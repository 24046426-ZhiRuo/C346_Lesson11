import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { datasource } from "./Data.js";

const styles = StyleSheet.create({
    label: {
        fontSize: 18,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        padding: 10,
        marginBottom: 15,
        fontSize: 18
    },
    pickerBox: {
        borderWidth: 1,
        marginBottom: 15
    }
});

const Add = ({ navigation }) => {
    const letterState = useState("");
    const letter = letterState[0];
    const setLetter = letterState[1];

    const typeState = useState("Vowels");
    const letterType = typeState[0];
    const setLetterType = typeState[1];

    return (
        <View style={{ padding: 20 }}>
            <Text style={styles.label}>Letter:</Text>

            <TextInput
                style={styles.input}
                maxLength={1}
                value={letter}
                onChangeText={setLetter}
            />

            <View style={styles.pickerBox}>
                <Picker selectedValue={letterType} onValueChange={setLetterType}>
                    <Picker.Item label="Vowels" value="Vowels" />
                    <Picker.Item label="Consonants" value="Consonants" />
                </Picker>
            </View>

            <Button
                title="Submit"
                onPress={() => {
                    const first = datasource[0];
                    const second = datasource[1];

                    const countA = first.data.length + 1;
                    const countB = second.data.length + 1;

                    const newKeyA = letter + countA;
                    const newKeyB = letter + countB;

                    const finalItemA = { key: newKeyA };
                    const finalItemB = { key: newKeyB };

                    const pushA = first.data.push;
                    const pushB = second.data.push;

                    const matchA = letterType === "Vowels";
                    const matchB = letterType === "Consonants";

                    matchA && pushA.call(first.data, finalItemA);
                    matchB && pushB.call(second.data, finalItemB);

                    navigation.goBack();
                }}
            />
        </View>
    );
};

export default Add;
