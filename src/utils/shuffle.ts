import {
  ComprehensionQuestion,
  PresentedCompletion,
  PresentedQuestion,
  PresentedStory,
  SentenceCompletion,
  Story,
} from '../types/story';

/**
 * Shuffles question options using Fisher-Yates so repeated stories
 * never keep the correct answer in the same fixed letter position.
 */
export function shuffleQuestionOptions(question: ComprehensionQuestion): PresentedQuestion {
  const indices = question.options.map((_, idx) => idx);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  const shuffledOptions = indices.map((origIdx) => question.options[origIdx]);
  const newCorrectIndex = indices.indexOf(question.correctIndex);

  return {
    ...question,
    options: shuffledOptions,
    correctIndex: newCorrectIndex,
    originalIndices: indices,
  };
}

export function preparePresentedStory(story: Story): PresentedStory {
  return {
    ...story,
    questions: story.questions.map(shuffleQuestionOptions),
  };
}

export function prepareCompletion(item: SentenceCompletion): PresentedCompletion {
  const indices = item.options.map((_, idx) => idx);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return {
    ...item,
    options: indices.map((i) => item.options[i]),
    correctIndex: indices.indexOf(item.correctIndex),
  };
}
