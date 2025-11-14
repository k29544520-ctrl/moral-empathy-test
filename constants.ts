import type { Question } from './types';
import { EmpathyType } from './types';

export const QUESTIONS: Question[] = [
  // FA
  { id: 1, type: EmpathyType.FA, text: '다른 사람의 감정에 자연스럽게 이입되고, 그것을 말로 잘 표현하는 편이다.' },
  { id: 2, type: EmpathyType.FA, text: '누군가 힘들어하면, 저는 그 마음이 느껴지고 바로 위로의 말을 건넨다.' },
  { id: 3, type: EmpathyType.FA, text: '사람들과 대화할 때, 감정적인 분위기를 잘 읽고 적절히 반응한다.' },
  { id: 4, type: EmpathyType.FA, text: '친구가 고민을 털어놓으면 공감하며 구체적으로 어떻게 느꼈을지 이야기해준다.' },
  { id: 5, type: EmpathyType.FA, text: '감정이입과 감정표현이 모두 저에게 자연스럽다.' },
  // TA
  { id: 6, type: EmpathyType.TA, text: '상대방의 감정이 완전히 이해되지 않아도, 적절한 공감 표현은 할 수 있다.' },
  { id: 7, type: EmpathyType.TA, text: '실제로는 크게 느껴지지 않는 감정도 상황에 맞춰 공감하는 척 할 때가 있다.' },
  { id: 8, type: EmpathyType.TA, text: '분위기에 맞게 위로의 말이나 공감 표현을 잘 “연출”하는 편이다.' },
  { id: 9, type: EmpathyType.TA, text: '상대의 감정을 깊이 느끼지는 못하지만, 공감적 표현은 자연스럽게 나온다.' },
  { id: 10, type: EmpathyType.TA, text: '공감 표현이 진심일 때도 있지만, 형식적으로 할 때도 있다.' },
  // FP
  { id: 11, type: EmpathyType.FP, text: '다른 사람의 감정을 깊이 이해하지만 말로 표현하기가 어렵다.' },
  { id: 12, type: EmpathyType.FP, text: '공감하는 마음은 크지만 상대가 잘 느끼지 못할 때가 있다.' },
  { id: 13, type: EmpathyType.FP, text: '누군가 힘들어하면 속으로는 안타깝지만, 어떻게 위로해야 할지 고민만 한다.' },
  { id: 14, type: EmpathyType.FP, text: '감정적으로는 충분히 공감하지만 표현이 어색해 묵묵히 들어주는 편이다.' },
  { id: 15, type: EmpathyType.FP, text: '마음은 움직이지만 행동이나 말이 따라가지 않아 아쉬움을 느낀다.' },
  // TP
  { id: 16, type: EmpathyType.TP, text: '다른 사람의 감정 상태를 파악하는 데 어려움을 느낀다.' },
  { id: 17, type: EmpathyType.TP, text: '누군가의 고민을 들어도 크게 감정적으로 느껴지지 않는다.' },
  { id: 18, type: EmpathyType.TP, text: '공감 표현이 익숙하지 않아 대부분 말을 아끼는 편이다.' },
  { id: 19, type: EmpathyType.TP, text: '감정적인 대화 상황에서 자연스러운 공감 반응이 잘 떠오르지 않는다.' },
  { id: 20, type: EmpathyType.TP, text: '다른 사람의 슬픔이나 기쁨에 함께 몰입하기가 어렵다.' },
];

export const LIKERT_SCALE = [
  { score: 1, label: '전혀 그렇지 않다' },
  { score: 2, label: '그렇지 않다' },
  { score: 3, label: '보통이다' },
  { score: 4, label: '그렇다' },
  { score: 5, label: '매우 그렇다' },
];

export const EMPATHY_TYPE_DETAILS = {
  [EmpathyType.FA]: {
    title: '풍부한 공감 표현형 (FA)',
    description: '공감 능력과 표현력이 모두 뛰어난 따뜻한 소통가',
    details: '당신은 타인의 감정을 마치 자신의 것처럼 깊이 느끼고, 그 마음을 따뜻한 말과 행동으로 표현하는 데 능숙한 \'공감의 연주자\'입니다. 사람들은 당신의 진심 어린 위로와 격려 속에서 안정감을 느끼며, 당신 주변에는 늘 긍정적인 유대감이 형성됩니다. 당신의 공감 능력은 단순한 감정 이입을 넘어, 관계를 돈독하게 만들고 팀에 활력을 불어넣는 강력한 힘이 됩니다.',
    color: 'bg-green-500',
  },
  [EmpathyType.TA]: {
    title: '사회적 공감 표현형 (TA)',
    description: '상황을 빠르게 파악하고 능숙하게 반응하는 전략가',
    details: '당신은 사회적 상황을 빠르게 읽어내고 그에 맞는 최적의 반응을 연출하는 \'관계의 전략가\'입니다. 내면에서 큰 감정적 동요를 느끼지 않더라도, 상대방이 원하는 공감과 지지를 정확히 파악하여 표현할 수 있습니다. 이러한 능력 덕분에 당신은 어떤 조직에서든 원만한 대인 관계를 유지하며, 갈등을 중재하고 분위기를 긍정적으로 이끄는 데 탁월한 재능을 보입니다. 때로는 진정한 감정 교류에 대한 고민이 있을 수 있지만, 당신의 사회적 지능은 많은 상황에서 빛을 발합니다.',
    color: 'bg-blue-500',
  },
  [EmpathyType.FP]: {
    title: '내면적 공감형 (FP)',
    description: '마음은 깊지만 표현이 서툰 진중한 지지자',
    details: '당신은 누구보다 깊은 공감 능력을 지녔지만, 그 마음을 밖으로 꺼내 보이는 데 서툰 \'묵묵한 지지자\'입니다. 마음속에서는 상대의 아픔에 함께 눈물 흘리고 있지만, 겉으로는 어떤 말을 건네야 할지 몰라 그저 곁을 지킬 때가 많습니다. 당신의 진심은 화려한 언변이 아닌, 묵묵한 행동과 변치 않는 신뢰로 전해집니다. 당신을 깊이 이해하는 사람들은 당신이 세상에서 가장 든든한 내 편임을 알고 있습니다.',
    color: 'bg-yellow-500',
  },
  [EmpathyType.TP]: {
    title: '분석적 사고형 (TP)',
    description: '감정보다는 논리와 사실을 중시하는 문제 해결사',
    details: '당신은 감정의 소용돌이 속에서도 평정심을 잃지 않고, 문제의 본질을 파고드는 \'냉철한 문제 해결사\'입니다. 타인의 감정에 쉽게 동화되기보다는, 상황을 객관적으로 분석하고 실질적인 해결책을 제시하는 것을 우선시합니다. 이로 인해 때로 차갑다는 오해를 받기도 하지만, 위기 상황에서는 당신의 침착함과 논리적인 판단력이 모두에게 방향을 제시하는 등대가 됩니다. 감정적 위로보다는 현실적인 대안을 통해 상대를 돕는 것이 당신만의 공감 방식입니다.',
    color: 'bg-red-500',
  },
};