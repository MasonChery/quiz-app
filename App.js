import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Question from "./component/Question";
import Summary from "./component/Summary";

const Stack = createNativeStackNavigator();

export default function App() {
  const quizData = [
    {
      prompt: "What Basketball Team is located in Orlando?",
      type: "multiple-choice",
      choices: ["Miami Heat", "Orlando Magic", "Chicago Bulls", "Osceola Magic"],
      correct: 1,
    },
    {
      prompt: "What Teams Did LeBron Win Championships with?",
      type: "multiple-answer",
      choices: ["Miami", "Raptors", "Cleveland", "Lakers"],
      correct: [0, 2, 3],
    },
    {
      prompt: "The Orlando Magic has Won a Championship Before",
      type: "true-false",
      choices: ["True", "False"],
      correct: 1,
    },
  ];

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Question"
          component={Question}
          initialParams={{
            data: quizData,
            index: 0,
            answers: [],
          }}
        />

        <Stack.Screen name="Summary" component={Summary} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
