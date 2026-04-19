import React from "react";
import { View, Text } from "react-native";

export default function Summary({ route }) {
  const data = route.params.data;
  const answers = route.params.answers;

  let score = 0;

  return (
    <View style={{ padding: 20 }}>
      <Text testID="total" style={{ fontSize: 22, marginBottom: 20 }}>
        Score: {score} / {data.length}
      </Text>

      {data.map((question, i) => {
        let correct = question.correct;
        let userAnswer = answers[i] || [];

        if (!Array.isArray(correct)) {
          correct = [correct];
        }

        let isCorrect = true;

        if (correct.length !== userAnswer.length) {
          isCorrect = false;
        } else {
          for (let j = 0; j < correct.length; j++) {
            if (correct[j] !== userAnswer[j]) {
              isCorrect = false;
            }
          }
        }

        if (isCorrect) {
          score = score + 1;
        }

        return (
          <View key={i} style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: "bold" }}>
              {question.prompt}
            </Text>

            {question.choices.map((choice, index) => {
              let isCorrectChoice = correct.includes(index);

              return (
                <Text
                  key={index}
                  style={{
                    fontWeight: isCorrectChoice ? "bold" : "normal",
                    color: isCorrectChoice ? "green" : "black",
                  }}
                >
                  {choice}
                </Text>
              );
            })}
          </View>
        );
      })}

      <Text style={{ marginTop: 20, fontSize: 18 }}>
        Final Score: {score}
      </Text>
    </View>
  );
}
