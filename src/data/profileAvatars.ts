import { ProfileAvatarId } from '../types';

interface ProfileAvatar {
  id: ProfileAvatarId;
  name: string;
  src: string;
}

export const PROFILE_AVATARS: ProfileAvatar[] = [
  { id: 'abelha', name: 'Abelha', src: '/avatar/abelha.png' },
  { id: 'aranha', name: 'Aranha', src: '/avatar/aranha.png' },
  { id: 'arara', name: 'Arara', src: '/avatar/arara.png' },
  { id: 'borboleta', name: 'Borboleta', src: '/avatar/borboleta.png' },
  { id: 'crocodilo', name: 'Crocodilo', src: '/avatar/crocodilo.png' },
  { id: 'jacutinga', name: 'Jacutinga', src: '/avatar/jacutinga.png' },
  { id: 'joaninha', name: 'Joaninha', src: '/avatar/joaninha.png' },
  { id: 'leao', name: 'Leão', src: '/avatar/leao.png' },
  { id: 'onca', name: 'Onça', src: '/avatar/onca.png' },
  { id: 'pantera', name: 'Pantera', src: '/avatar/pantera.png' },
  { id: 'pavao', name: 'Pavão', src: '/avatar/pavao.png' },
  { id: 'peixe', name: 'Peixe', src: '/avatar/peixe.png' },
  { id: 'pinguim', name: 'Pinguim', src: '/avatar/pinguim.png' },
  { id: 'rato', name: 'Rato', src: '/avatar/rato.png' },
  { id: 'sucuri', name: 'Sucuri', src: '/avatar/sucuri.png' },
  { id: 'tartaruga', name: 'Tartaruga', src: '/avatar/tartaruga.png' },
  { id: 'tatu', name: 'Tatu', src: '/avatar/tatu.png' },
  { id: 'tucano', name: 'Tucano', src: '/avatar/tucano.png' },
  { id: 'urso-panda', name: 'Urso panda', src: '/avatar/urso-panda.png' },
  { id: 'urso-pardo', name: 'Urso pardo', src: '/avatar/urso-pardo.png' },
  { id: 'vaca', name: 'Vaca', src: '/avatar/vaca.png' },
  { id: 'veado', name: 'Veado', src: '/avatar/veado.png' },
];
