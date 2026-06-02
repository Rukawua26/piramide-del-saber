import { Question } from '../data/questions';

export function validateQuestions(questionList: Question[]) {
  const ids = new Set<number>();
  const errors: string[] = [];

  questionList.forEach((question) => {
    if (ids.has(question.id)) {
      errors.push(`Pregunta duplicada con id ${question.id}`);
    }
    ids.add(question.id);

    if (question.level < 1 || question.level > 5) {
      errors.push(`Pregunta ${question.id}: nivel inválido ${question.level}`);
    }

    if (question.options.length !== 4) {
      errors.push(`Pregunta ${question.id}: debe tener exactamente 4 opciones`);
    }

    if (question.correctIndex < 0 || question.correctIndex >= question.options.length) {
      errors.push(`Pregunta ${question.id}: correctIndex fuera de rango`);
    }
  });

  return errors;
}
