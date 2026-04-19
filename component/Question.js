import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, BackHandler } from "react-native";
import { Button } from "@rneui/themed";

export default function Question({ route, navigation }) {
  const data = route.params.data;
  const index = route.params.index;
  const answers = route.params.answers;

  const question = data[index];

  const [selected, setSelected] = useState([]);

 
  useEffect(() => {
    BackHandler.addEventListener("hardwareBackPress", () => true);
  }, []);

  function chooseAnswer(i) {
    if (question.type === "multiple-answer") {
      if (selected.includes(i)) {
        setSelected(selected.filter((item) => item !== i));
      } else {
        setSelected([...selected, i]);
      }
    } else {
      setSelected([i]);
    }
  }

  function next() {
    answers[index] = selected;

    if (index === data.length - 1) {
      navigation.replace("Summary", {
        data: data,
        answers: answers,
      });
    } else {
      navigation.replace("Question", {
        data: data,
        index: index + 1,
        answers: answers,
      });
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        {question.prompt}
      </Text>

      {question.choices.map((choice, i) => {
        let isSelected = selected.includes(i);

        return (
          <TouchableOpacity
            testID="choices"
            key={i}
            onPress={() => chooseAnswer(i)}
            style={{
              padding: 12,
              marginBottom: 10,
              borderWidth: 1,
              backgroundColor: isSelected ? " gray" : "white",
            }}
          >
            <Text>{choice}</Text>
          </TouchableOpacity>
        );
      })}

<Button title="Next" onPress={next}
    buttonStyle={{ 
    paddingVertical: 5,
    paddingHorizontal: 15,
    backgroundColor: "red",
  }}
    containerStyle={{
    marginTop: 20,
    width: 120,
    alignSelf: "center",
  }}
      />
</View>
  );
}
