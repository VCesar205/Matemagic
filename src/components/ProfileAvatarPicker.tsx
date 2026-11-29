import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { PROFILE_AVATARS } from '../data/profileAvatars';
import { ProfileAvatarId } from '../types';

interface ProfileAvatarPickerProps {
  selectedAvatarId?: ProfileAvatarId;
  onClose: () => void;
  onSelectAvatar: (avatarId: ProfileAvatarId) => Promise<void>;
}

export const ProfileAvatarPicker: React.FC<ProfileAvatarPickerProps> = ({
  selectedAvatarId,
  onClose,
  onSelectAvatar,
}) => {
  const [savingAvatarId, setSavingAvatarId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleSelect = async (avatarId: ProfileAvatarId) => {
    setSavingAvatarId(avatarId);
    setError('');

    try {
      await onSelectAvatar(avatarId);
      onClose();
    } catch (saveError) {
      console.error('Não foi possível salvar o ícone de perfil:', saveError);
      setError('Não foi possível salvar seu ícone. Tente novamente.');
    } finally {
      setSavingAvatarId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !savingAvatarId) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-avatar-title"
        className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="profile-avatar-title" className="text-xl font-black text-slate-900">
              Escolha seu ícone de perfil
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Seu ícone fica salvo no perfil e aparece na plataforma.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={Boolean(savingAvatarId)}
            aria-label="Fechar seleção de ícone"
            className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid max-h-[60vh] grid-cols-3 gap-3 overflow-y-auto sm:grid-cols-4 md:grid-cols-5">
          {PROFILE_AVATARS.map((avatar) => {
            const isSelected = selectedAvatarId === avatar.id;
            const isSaving = savingAvatarId === avatar.id;

            return (
              <button
                key={avatar.id}
                type="button"
                onClick={() => handleSelect(avatar.id)}
                disabled={Boolean(savingAvatarId)}
                aria-pressed={isSelected}
                className={`relative flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50 disabled:cursor-wait disabled:opacity-60 ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-100'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <img
                  src={avatar.src}
                  alt=""
                  className="h-14 w-14 rounded-full object-contain"
                />
                <span className="text-xs font-semibold text-slate-700">{avatar.name}</span>
                {isSelected && (
                  <span className="absolute right-2 top-2 rounded-full bg-emerald-600 p-1 text-white">
                    <Check className="h-3 w-3" />
                  </span>
                )}
                {isSaving && (
                  <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/70 text-xs font-bold text-emerald-700">
                    Salvando…
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}
      </section>
    </div>
  );
};
