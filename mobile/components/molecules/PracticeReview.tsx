import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../atoms/ActionButton';
import { palette, shared } from '../styles';
import {
  type Day,
  type PracticeChoice,
  type ReviewInput,
  difficulties,
  format,
  reviewResults,
  reviewSummary,
} from '../../practice';

type Props = {
  day: Day;
  choice?: PracticeChoice;
  disabled: boolean;
  onChoose: (choice: PracticeChoice) => void;
  onReview: (review: ReviewInput) => void;
};

function Options<T extends string | number>({
  question,
  options,
  selected,
  disabled,
  onSelect,
}: {
  question: string;
  options: ReadonlyArray<readonly [T, string]>;
  selected?: T;
  disabled: boolean;
  onSelect: (value: T) => void;
}) {
  return (
    <View
      style={s.group}
      accessibilityRole="radiogroup"
      accessibilityLabel={question}
    >
      <Text style={shared.body}>{question}</Text>
      <View style={s.choices}>
        {options.map(([value, label]) => (
          <Pressable
            key={value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected === value }}
            disabled={disabled}
            onPress={() => onSelect(value)}
            style={[s.option, selected === value && s.selected]}
          >
            <Text style={shared.body}>{label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const difficultyOptions = difficulties.map(
  (label, index) => [index + 1, label] as const,
);
const resultOptions = (
  Object.keys(reviewResults) as (keyof typeof reviewResults)[]
).map(key => [key, reviewResults[key]] as const);

export function PracticeReview({
  day,
  choice,
  disabled,
  onChoose,
  onReview,
}: Props) {
  const [difficulty, setDifficulty] = useState<number>();
  const [result, setResult] = useState<keyof typeof reviewResults>();
  const review = day.reviews?.[day.date];
  const suggestion = day.reviewPlan?.[day.date];
  if (!day.done && suggestion && !choice) {
    return (
      <View style={s.panel}>
        <Text style={shared.label}>REVISÃO SUGERIDA</Text>
        <Text style={shared.body}>{suggestion.title}</Text>
        <ActionButton
          label="Escolher esta revisão"
          disabled={disabled}
          onPress={() => onChoose(suggestion)}
        />
      </View>
    );
  }
  if (review) {
    return (
      <View style={s.panel}>
        <Text style={shared.body}>{reviewSummary(review)}</Text>
        {review.nextDate && day.reviewPlan?.[review.nextDate] && (
          <Text style={shared.body}>
            Revisão sugerida para {format(review.nextDate)}.
          </Text>
        )}
      </View>
    );
  }
  if (!day.reviewPending) return null;
  return (
    <View style={s.panel}>
      <Text style={shared.label}>AVALIAÇÃO OPCIONAL</Text>
      <Options
        question="Como foi o desafio?"
        options={difficultyOptions}
        selected={difficulty}
        disabled={disabled}
        onSelect={setDifficulty}
      />
      <Options
        question="Você atingiu o critério do exercício na primeira tentativa?"
        options={resultOptions}
        selected={result}
        disabled={disabled}
        onSelect={setResult}
      />
      <ActionButton
        label="Salvar avaliação"
        disabled={disabled || !difficulty || !result}
        onPress={() => {
          if (difficulty && result) onReview({ difficulty, result });
        }}
      />
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={() => onReview({ skip: true })}
        style={s.skip}
      >
        <Text style={shared.body}>Pular avaliação</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  panel: {
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.edge,
    backgroundColor: palette.paperInset,
  },
  group: { gap: 8 },
  choices: { gap: 8, flexDirection: 'row', flexWrap: 'wrap' },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: palette.edge,
  },
  selected: { borderColor: palette.rust, backgroundColor: palette.canvas },
  skip: { alignSelf: 'flex-start', paddingVertical: 10 },
});
