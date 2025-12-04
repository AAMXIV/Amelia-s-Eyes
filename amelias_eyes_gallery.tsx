import React, { useState, useEffect } from 'react';
import { Heart, Lock, Unlock, Eye, EyeOff, Plus, X, Shield, Trash2, Download } from 'lucide-react';

export default function AmeliasEyesGallery() {
  const [isAppUnlocked, setIsAppUnlocked] = useState(false);
  const [appPassword, setAppPassword] = useState('');
  const [storedAppPassword, setStoredAppPassword] = useState('');
  const [isSettingPassword, setIsSettingPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [vaultPassword, setVaultPassword] = useState('');
  const [storedVaultPassword, setStoredVaultPassword] = useState('');
  const [isSettingVaultPassword, setIsSettingVaultPassword] = useState(false);
  const [confirmVaultPassword, setConfirmVaultPassword] = useState('');
  
  const [photos, setPhotos] = useState([]);
  const [vaultPhotos, setVaultPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showVault, setShowVault] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedAppPass = localStorage.getItem('amelias_app_password');
    const savedVaultPass = localStorage.getItem('amelias_vault_password');
    const savedPhotos = localStorage.getItem('amelias_photos');
    const savedVaultPhotos = localStorage.getItem('amelias_vault_photos');
    
    if (savedAppPass) setStoredAppPassword(savedAppPass);
    if (savedVaultPass) setStoredVaultPassword(savedVaultPass);
    if (savedPhotos) setPhotos(JSON.parse(savedPhotos));
    if (savedVaultPhotos) setVaultPhotos(JSON.parse(savedVaultPhotos));
  }, []);

  const handleSetAppPassword = () => {
    if (appPassword.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }
    if (appPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    localStorage.setItem('amelias_app_password', appPassword);
    setStoredAppPassword(appPassword);
    setIsAppUnlocked(true);
    setIsSettingPassword(false);
    setAppPassword('');
    setConfirmPassword('');
    setError('');
  };

  const handleAppLogin = () => {
    if (appPassword === storedAppPassword) {
      setIsAppUnlocked(true);
      setAppPassword('');
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handleSetVaultPassword = () => {
    if (vaultPassword.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }
    if (vaultPassword !== confirmVaultPassword) {
      setError('Passwords do not match');
      return;
    }
    localStorage.setItem('amelias_vault_password', vaultPassword);
    setStoredVaultPassword(vaultPassword);
    setIsVaultUnlocked(true);
    setIsSettingVaultPassword(false);
    setVaultPassword('');
    setConfirmVaultPassword('');
    setError('');
  };

  const handleVaultLogin = () => {
    if (vaultPassword === storedVaultPassword) {
      setIsVaultUnlocked(true);
      setVaultPassword('');
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handleFileUpload = (e, isVault = false) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newPhoto = {
          id: Date.now() + Math.random(),
          src: event.target.result,
          name: file.name
        };
        
        if (isVault) {
          const updated = [...vaultPhotos, newPhoto];
          setVaultPhotos(updated);
          localStorage.setItem('amelias_vault_photos', JSON.stringify(updated));
        } else {
          const updated = [...photos, newPhoto];
          setPhotos(updated);
          localStorage.setItem('amelias_photos', JSON.stringify(updated));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const deletePhoto = (id, isVault = false) => {
    if (isVault) {
      const updated = vaultPhotos.filter(p => p.id !== id);
      setVaultPhotos(updated);
      localStorage.setItem('amelias_vault_photos', JSON.stringify(updated));
    } else {
      const updated = photos.filter(p => p.id !== id);
      setPhotos(updated);
      localStorage.setItem('amelias_photos', JSON.stringify(updated));
    }
    setSelectedPhoto(null);
  };

  const moveToVault = (photo) => {
    const updated = photos.filter(p => p.id !== photo.id);
    setPhotos(updated);
    localStorage.setItem('amelias_photos', JSON.stringify(updated));
    
    const vaultUpdated = [...vaultPhotos, photo];
    setVaultPhotos(vaultUpdated);
    localStorage.setItem('amelias_vault_photos', JSON.stringify(vaultUpdated));
    setSelectedPhoto(null);
  };

  if (!storedAppPassword && !isSettingPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-pink-400 to-rose-500 p-4 rounded-full">
              <Heart className="w-12 h-12 text-white" fill="white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
            Amelia's Eyes
          </h1>
          <p className="text-center text-gray-600 mb-8">Welcome! Set up your app password</p>
          <button
            onClick={() => setIsSettingPassword(true)}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-105"
          >
            Create Password
          </button>
        </div>
      </div>
    );
  }

  if (isSettingPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Set App Password</h2>
          <div className="space-y-4">
            <div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={appPassword}
                onChange={(e) => setAppPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
              />
            </div>
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="text-pink-500 text-sm flex items-center gap-2"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showPassword ? 'Hide' : 'Show'} Password
            </button>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              onClick={handleSetAppPassword}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-full font-semibold"
            >
              Set Password
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAppUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-pink-400 to-rose-500 p-4 rounded-full animate-pulse">
              <Lock className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
            Amelia's Eyes
          </h1>
          <p className="text-center text-gray-600 mb-8">Enter password to unlock</p>
          <div className="space-y-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={appPassword}
              onChange={(e) => setAppPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAppLogin()}
              className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="text-pink-500 text-sm flex items-center gap-2"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showPassword ? 'Hide' : 'Show'} Password
            </button>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              onClick={handleAppLogin}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-105"
            >
              Unlock
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showVault && !storedVaultPassword && !isSettingVaultPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-pink-600 to-rose-700 p-4 rounded-full">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Private Vault</h2>
          <p className="text-center text-gray-600 mb-8">Set up vault password</p>
          <button
            onClick={() => setIsSettingVaultPassword(true)}
            className="w-full bg-gradient-to-r from-pink-600 to-rose-700 text-white py-3 rounded-full font-semibold mb-4"
          >
            Create Vault Password
          </button>
          <button
            onClick={() => setShowVault(false)}
            className="w-full text-gray-600 py-2"
          >
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  if (isSettingVaultPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Set Vault Password</h2>
          <div className="space-y-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter vault password"
              value={vaultPassword}
              onChange={(e) => setVaultPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm vault password"
              value={confirmVaultPassword}
              onChange={(e) => setConfirmVaultPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="text-pink-500 text-sm flex items-center gap-2"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showPassword ? 'Hide' : 'Show'} Password
            </button>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              onClick={handleSetVaultPassword}
              className="w-full bg-gradient-to-r from-pink-600 to-rose-700 text-white py-3 rounded-full font-semibold"
            >
              Set Vault Password
            </button>
            <button
              onClick={() => {
                setIsSettingVaultPassword(false);
                setShowVault(false);
              }}
              className="w-full text-gray-600 py-2"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showVault && !isVaultUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-pink-600 to-rose-700 p-4 rounded-full animate-pulse">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Private Vault</h2>
          <p className="text-center text-gray-600 mb-8">Enter vault password</p>
          <div className="space-y-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter vault password"
              value={vaultPassword}
              onChange={(e) => setVaultPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleVaultLogin()}
              className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="text-pink-500 text-sm flex items-center gap-2"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showPassword ? 'Hide' : 'Show'} Password
            </button>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              onClick={handleVaultLogin}
              className="w-full bg-gradient-to-r from-pink-600 to-rose-700 text-white py-3 rounded-full font-semibold"
            >
              Unlock Vault
            </button>
            <button
              onClick={() => setShowVault(false)}
              className="w-full text-gray-600 py-2"
            >
              Back to Gallery
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentPhotos = showVault ? vaultPhotos : photos;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100">
      <div className="max-w-6xl mx-auto p-4">
        <div className="flex items-center justify-between mb-8 pt-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-pink-400 to-rose-500 p-3 rounded-full">
              <Heart className="w-8 h-8 text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                Amelia's Eyes
              </h1>
              <p className="text-gray-600 text-sm">
                {showVault ? '🔒 Private Vault' : '📸 My Gallery'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setShowVault(!showVault);
                setIsVaultUnlocked(false);
              }}
              className={`px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-all ${
                showVault
                  ? 'bg-pink-500 text-white'
                  : 'bg-white text-pink-500 hover:bg-pink-50'
              }`}
            >
              <Shield className="w-4 h-4" />
              {showVault ? 'Exit Vault' : 'Vault'}
            </button>
          </div>
        </div>

        <div className="mb-6">
          <label className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-full cursor-pointer hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-105 w-full max-w-xs mx-auto">
            <Plus className="w-5 h-5" />
            <span className="font-semibold">Add Photos</span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => handleFileUpload(e, showVault)}
              className="hidden"
            />
          </label>
        </div>

        {currentPhotos.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-pink-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No photos yet. Add some memories!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {currentPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="aspect-square bg-white rounded-2xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                <img
                  src={photo.src}
                  alt={photo.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {selectedPhoto && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="relative max-w-4xl w-full">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-12 right-0 text-white hover:text-pink-300 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.name}
                className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
              />
              <div className="flex gap-2 mt-4 justify-center">
                {!showVault && (
                  <button
                    onClick={() => moveToVault(selectedPhoto)}
                    className="bg-pink-600 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-pink-700 transition-colors"
                  >
                    <Shield className="w-4 h-4" />
                    Move to Vault
                  </button>
                )}
                <button
                  onClick={() => deletePhoto(selectedPhoto.id, showVault)}
                  className="bg-red-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}