import React, { useRef, useState, useCallback } from 'react';

const PhotoCapture = ({ onPhotoCapture, onClose }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [error, setError] = useState('');

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        }
      });
      
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsCameraActive(true);
      setError('');
    } catch (err) {
      setError('Unable to access camera. Please check permissions.');
      console.error('Camera access error:', err);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsCameraActive(false);
    }
  }, [stream]);

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw the video frame to canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert canvas to blob
      canvas.toBlob((blob) => {
        if (blob) {
          const photoFile = new File([blob], 'guest_photo.jpg', { type: 'image/jpeg' });
          setPhoto(photoFile);
        }
      }, 'image/jpeg', 0.8);
    }
  }, []);

  const retakePhoto = useCallback(() => {
    setPhoto(null);
  }, []);

  const confirmPhoto = useCallback(() => {
    if (photo) {
      onPhotoCapture(photo);
      stopCamera();
    }
  }, [photo, onPhotoCapture, stopCamera]);

  const handleClose = useCallback(() => {
    stopCamera();
    onClose();
  }, [stopCamera, onClose]);

  React.useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">📸 Guest Photo Capture</h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          {!photo ? (
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-64 bg-gray-900 rounded-lg object-cover"
              />
              {!isCameraActive && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 rounded-lg">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">📷</div>
                    <p>Camera loading...</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="relative">
              <img
                src={URL.createObjectURL(photo)}
                alt="Captured photo"
                className="w-full h-64 bg-gray-900 rounded-lg object-cover"
              />
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />

          <div className="flex justify-center gap-4">
            {!photo ? (
              <button
                onClick={capturePhoto}
                disabled={!isCameraActive}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                📸 Capture Photo
              </button>
            ) : (
              <>
                <button
                  onClick={retakePhoto}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-semibold"
                >
                  🔄 Retake
                </button>
                <button
                  onClick={confirmPhoto}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                >
                  ✅ Confirm Photo
                </button>
              </>
            )}
          </div>

          <div className="text-center text-sm text-gray-600">
            <p>Please ensure the guest's face is clearly visible in the photo.</p>
            <p>This photo will be stored for check-in records.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoCapture;
