import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, CameraOff, RefreshCw, Hand, TriangleAlert } from "lucide-react";
import * as faceapi from "face-api.js";
import * as handPoseDetection from "@tensorflow-models/hand-pose-detection";
import "@tensorflow/tfjs-backend-webgl";
import * as tf from "@tensorflow/tfjs-core";

interface EmotionData {
  label: string;
  value: number;
  color: string;
}

interface SignData {
  label: string;
  confidence: number;
}

const emotionColorMap: Record<string, string> = {
  Happiness: "hsl(160 80% 45%)",
  Sadness: "hsl(200 100% 50%)",
  Surprise: "hsl(280 100% 65%)",
  Anger: "hsl(0 80% 55%)",
  Fear: "hsl(25 100% 55%)",
  Disgust: "hsl(120 50% 45%)",
  Neutral: "hsl(220 15% 50%)",
};

const MODEL_BASE_URL = "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model";

const emotionMap: Array<{ source: keyof faceapi.FaceExpressions; label: string }> = [
  { source: "happy", label: "Happiness" },
  { source: "sad", label: "Sadness" },
  { source: "surprised", label: "Surprise" },
  { source: "angry", label: "Anger" },
  { source: "fearful", label: "Fear" },
  { source: "disgusted", label: "Disgust" },
  { source: "neutral", label: "Neutral" },
];

const fingerExtended = (landmarks: handPoseDetection.Keypoint[], tip: number, pip: number, mcp: number) => {
  return (landmarks[tip]?.y ?? 0) < (landmarks[pip]?.y ?? 0) && (landmarks[pip]?.y ?? 0) < (landmarks[mcp]?.y ?? 0);
};

const classifySign = (landmarks: handPoseDetection.Keypoint[]): SignData | null => {
  const index = fingerExtended(landmarks, 8, 6, 5);
  const middle = fingerExtended(landmarks, 12, 10, 9);
  const ring = fingerExtended(landmarks, 16, 14, 13);
  const pinky = fingerExtended(landmarks, 20, 18, 17);
  const thumbUp = (landmarks[4]?.y ?? 0) < (landmarks[3]?.y ?? 0) && (landmarks[3]?.y ?? 0) < (landmarks[2]?.y ?? 0);

  if (index && middle && ring && pinky) {
    return { label: "Hello / Open Palm", confidence: 92 };
  }
  if (!index && !middle && !ring && !pinky) {
    return { label: "No / Fist", confidence: 86 };
  }
  if (thumbUp && !index && !middle && !ring && !pinky) {
    return { label: "Yes / Thumbs Up", confidence: 88 };
  }
  if (index && middle && !ring && !pinky) {
    return { label: "Peace / V Sign", confidence: 82 };
  }
  if (index && !middle && !ring && !pinky) {
    return { label: "Pointing", confidence: 78 };
  }
  return null;
};

const CameraEmotionDetector = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const [handDetected, setHandDetected] = useState(false);
  const [emotions, setEmotions] = useState<EmotionData[]>([]);
  const [overallMood, setOverallMood] = useState("Analyzing...");
  const [signData, setSignData] = useState<SignData | null>(null);
  const [cameraError, setCameraError] = useState("");
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const handDetectorRef = useRef<handPoseDetection.HandDetector | null>(null);
  const modelsLoadedRef = useRef(false);

  const loadModels = useCallback(async () => {
    if (modelsLoadedRef.current) return;
    setIsModelLoading(true);
    await tf.setBackend("webgl");
    await tf.ready();

    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_BASE_URL),
      faceapi.nets.faceExpressionNet.loadFromUri(MODEL_BASE_URL),
    ]);

    handDetectorRef.current = await handPoseDetection.createDetector(
      handPoseDetection.SupportedModels.MediaPipeHands,
      {
        runtime: "tfjs",
        modelType: "lite",
        maxHands: 1,
      }
    );

    modelsLoadedRef.current = true;
    setIsModelLoading(false);
  }, []);

  const updateEmotionData = (faceExpressions: faceapi.FaceExpressions) => {
    const normalized = emotionMap
      .map(({ source, label }) => ({
        label,
        value: Math.round((faceExpressions[source] ?? 0) * 100),
        color: emotionColorMap[label],
      }))
      .sort((a, b) => b.value - a.value);

    setEmotions(normalized);
    setOverallMood(normalized[0]?.label ?? "Neutral");
  };

  const analyzeFrame = useCallback(async () => {
    if (!videoRef.current || videoRef.current.readyState < 2) return;

    const faceResult = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (faceResult) {
      setFaceDetected(true);
      updateEmotionData(faceResult.expressions);
    } else {
      setFaceDetected(false);
      setEmotions([]);
      setOverallMood("No face detected");
    }

    if (!handDetectorRef.current) return;

    const hands = await handDetectorRef.current.estimateHands(videoRef.current, {
      flipHorizontal: true,
      staticImageMode: false,
    });

    if (hands.length > 0) {
      const landmarks = hands[0].keypoints;
      setHandDetected(true);
      setSignData(classifySign(landmarks));
    } else {
      setHandDetected(false);
      setSignData(null);
    }
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setCameraError("");
      await loadModels();

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setIsActive(true);

      intervalRef.current = setInterval(() => {
        void analyzeFrame();
      }, 900);
    } catch {
      setCameraError("Camera access is blocked or unavailable on this device.");
    }
  }, [analyzeFrame, loadModels]);

  const stopCamera = useCallback(() => {
    stream?.getTracks().forEach((t) => t.stop());
    if (intervalRef.current) clearInterval(intervalRef.current);
    setStream(null);
    setIsActive(false);
    setFaceDetected(false);
    setHandDetected(false);
    setEmotions([]);
    setSignData(null);
    setOverallMood("Analyzing...");
  }, [stream]);

  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((t) => t.stop());
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [stream]);

  return (
    <div className="p-6 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Live Emotion + Gesture Detection
        </h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Real-time facial emotion percentages with basic sign gesture recognition using on-device ML
        </p>
      </div>

      {cameraError && (
        <div className="glass rounded-xl p-3 flex items-start gap-2 max-w-2xl mx-auto">
          <TriangleAlert className="w-4 h-4 text-destructive mt-0.5" />
          <p className="text-sm text-muted-foreground">{cameraError}</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
        {/* Camera feed */}
        <div className="relative w-full max-w-md mx-auto lg:mx-0">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glass-vibrant">
            {isActive ? (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                {/* Face detection overlay */}
                {faceDetected && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <div
                      className="w-36 h-44 border-2 rounded-2xl"
                      style={{
                        borderColor: "hsl(160 80% 45% / 0.6)",
                        boxShadow: "0 0 20px hsl(160 80% 45% / 0.2), inset 0 0 20px hsl(160 80% 45% / 0.05)",
                      }}
                    />
                    {/* Corner markers */}
                    <div className="absolute w-40 h-48 flex items-center justify-center">
                      {[
                        "top-0 left-0 border-t-2 border-l-2 rounded-tl-lg",
                        "top-0 right-0 border-t-2 border-r-2 rounded-tr-lg",
                        "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg",
                        "bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg",
                      ].map((cls, i) => (
                        <motion.div
                          key={i}
                          className={`absolute w-5 h-5 ${cls}`}
                          style={{ borderColor: "hsl(280 100% 65% / 0.8)" }}
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
                {/* Status indicator */}
                <div className="absolute top-3 left-3 flex items-center gap-2 glass rounded-full px-3 py-1.5">
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: faceDetected ? "hsl(160 80% 45%)" : "hsl(25 100% 55%)" }}
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-[10px] font-medium text-foreground">
                    {faceDetected ? "Face Detected" : isModelLoading ? "Loading models..." : "Scanning..."}
                  </span>
                </div>

                <div className="absolute top-3 right-3 flex items-center gap-2 glass rounded-full px-3 py-1.5">
                  <Hand className="w-3 h-3 text-primary" />
                  <span className="text-[10px] font-medium text-foreground">
                    {handDetected ? "Hand Detected" : "No hand"}
                  </span>
                </div>

                {/* Overall mood badge */}
                {overallMood && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-3 left-3 right-3 glass rounded-xl p-3 flex items-center justify-between"
                  >
                    <span className="text-xs text-muted-foreground">Dominant Emotion</span>
                    <span className="text-sm font-display font-semibold gradient-text">{overallMood}</span>
                  </motion.div>
                )}
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <motion.div
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, hsl(280 100% 65% / 0.15), hsl(200 100% 50% / 0.1))",
                  }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Camera className="w-8 h-8 text-primary" />
                </motion.div>
                <p className="text-sm text-muted-foreground">Camera is off</p>
              </div>
            )}
          </div>

          {/* Camera toggle */}
          <div className="flex justify-center mt-4 gap-3">
            <motion.button
              onClick={isActive ? stopCamera : startCamera}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "glass text-destructive hover:bg-destructive/10"
                  : "btn-glow text-primary-foreground"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isActive ? (
                <>
                  <CameraOff className="w-4 h-4" />
                  <span className="relative z-10">Stop Camera</span>
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{isModelLoading ? "Loading AI..." : "Start Camera"}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Emotion breakdown */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-foreground">Emotion Analysis</h3>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <RefreshCw className="w-3 h-3 text-muted-foreground" />
                </motion.div>
              </div>

              <div className="space-y-3">
                {emotions
                  .sort((a, b) => b.value - a.value)
                  .map((emotion, i) => (
                    <motion.div
                      key={emotion.label}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="glass rounded-xl p-3 space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-foreground">{emotion.label}</span>
                        <span
                          className="text-sm font-display font-bold"
                          style={{ color: emotion.color }}
                        >
                          {emotion.value}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted/50 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: emotion.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${emotion.value}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  ))}

                {emotions.length === 0 && (
                  <div className="glass rounded-xl p-4 text-xs text-muted-foreground">
                    Looking for a face to estimate mood percentages.
                  </div>
                )}
              </div>

              <div className="glass-vibrant rounded-xl p-4 space-y-2">
                <h4 className="text-xs font-medium text-muted-foreground">Sign Gesture</h4>
                {signData ? (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-display font-semibold text-foreground">{signData.label}</span>
                      <span className="text-sm font-display font-bold text-primary">{signData.confidence}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${signData.confidence}%` }}
                        transition={{ duration: 0.6 }}
                      />
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Basic gesture set: open palm, fist, thumbs-up, peace, pointing.
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Raise your hand in frame for basic sign language gesture recognition.
                  </p>
                )}
              </div>

              {/* Risk assessment */}
              <div className="glass-vibrant rounded-xl p-4 space-y-2">
                <h4 className="text-xs font-medium text-muted-foreground">Risk Assessment</h4>
                {(() => {
                  const distress = emotions.find((e) => e.label === "Fear")?.value ?? 0;
                  const sadness = emotions.find((e) => e.label === "Sadness")?.value ?? 0;
                  const anger = emotions.find((e) => e.label === "Anger")?.value ?? 0;
                  const risk = Math.min(100, distress + sadness * 0.5 + anger * 0.3);
                  const level =
                    risk < 20 ? "Low" : risk < 45 ? "Moderate" : risk < 70 ? "Elevated" : "High";
                  const levelColor =
                    risk < 20
                      ? "hsl(160 80% 45%)"
                      : risk < 45
                      ? "hsl(45 90% 55%)"
                      : risk < 70
                      ? "hsl(25 100% 55%)"
                      : "hsl(0 80% 55%)";
                  return (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-display font-semibold" style={{ color: levelColor }}>
                          {level} Risk
                        </span>
                        <span className="text-lg font-display font-bold" style={{ color: levelColor }}>
                          {Math.round(risk)}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, hsl(160 80% 45%), ${levelColor})`,
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${risk}%` }}
                          transition={{ duration: 1 }}
                        />
                      </div>
                    </>
                  );
                })()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CameraEmotionDetector;
