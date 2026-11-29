import { Unit } from '../types';
export { LESSONS } from './lessonContent';

export const UNITS: Unit[] = [
  {
    id: 'unit1',
    number: 1,
    title: 'Fundamentos',
    description: 'Fundamentos matemáticos, operações básicas, múltiplos, divisores e frações.',
    icon: 'Calculator',
    topics: [
      { id: 'topic11', title: 'Conjuntos Numéricos', lessonId: 'aula11' },
      { id: 'topic12', title: 'Operações Matemáticas', lessonId: 'aula12' },
      { id: 'topic13', title: 'Múltiplos e Divisores', lessonId: 'aula13' },
      { id: 'topic14', title: 'Frações', lessonId: 'aula14' }
    ]
  },
  {
    id: 'unit2',
    number: 2,
    title: 'Proporcionalidade',
    description: 'Razão, proporção, divisão proporcional e regra de três simples e composta.',
    icon: 'Percent',
    topics: [
      { id: 'topic21', title: 'Razão', lessonId: 'aula21' },
      { id: 'topic22', title: 'Proporção', lessonId: 'aula22' },
      { id: 'topic23', title: 'Grandezas', lessonId: 'aula23' },
      { id: 'topic24', title: 'Regra de Três', lessonId: 'aula24' }
    ]
  },
  {
    id: 'unit3',
    number: 3,
    title: 'Números e Medidas',
    description: 'Porcentagem avançada, juros simples/compostos, sistemas métricos e teoria dos conjuntos.',
    icon: 'Scale',
    topics: [
      { id: 'topic31', title: 'Porcentagem', lessonId: 'aula31' },
      { id: 'topic32', title: 'Juros Simples e Compostos', lessonId: 'aula32' },
      { id: 'topic33', title: 'Sistema Métrico Decimal', lessonId: 'aula33' },
      { id: 'topic34', title: 'Teoria dos Conjuntos', lessonId: 'aula34' }
    ]
  },
  {
    id: 'unit4',
    number: 4,
    title: 'Funções',
    description: 'Conceitos gerais, estudo de sinais, funções afins, quadráticas e exponenciais.',
    icon: 'TrendingUp',
    topics: [
      { id: 'topic41', title: 'Conceito de Função', lessonId: 'aula41' },
      { id: 'topic42', title: 'Função Afim', lessonId: 'aula42' },
      { id: 'topic43', title: 'Função Quadrática', lessonId: 'aula43' },
      { id: 'topic44', title: 'Função Exponencial', lessonId: 'aula44' }
    ]
  }
];
