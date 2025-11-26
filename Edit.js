import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { datasource } from "./Data.js";

const styles = StyleSheet.create({
    label: {
        fontSize: 18,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        padding: 10,
        marginBottom: 20,
        fontSize: 18
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between"
    }
});

const Edit = ({ navigation, route }) => {
    const [letter, setLetter] = useState(route.params.key);

    return (
        <View style={{ padding: 20 }}>

            <Text style={styles.label}>Letter:</Text>

            <TextInput
                style={styles.input}
                maxLength={1}
                value={letter}
                onChangeText={setLetter}
            />

            <View style={styles.row}>

                <Button
                    title="Save"
                    onPress={() => {
                        let indexnum = 1;

                        if (route.params.type === "Vowels") {
                            indexnum = 0;
                        }

                        datasource[indexnum].data[route.params.index].key = letter;

                        navigation.navigate("Home");
                    }}
                />

                <Button
                    title="Delete"
                    onPress={() => {
                        let indexnum = 1;

                        if (route.params.type === "Vowels") {
                            indexnum = 0;
                        }

                        Alert.alert(
                            "Are you sure?",
                            "",
                            [
                                {
                                    text: "Yes",
                                    onPress: () => {
                                        datasource[indexnum].data.splice(route.params.index, 1);
                                        navigation.navigate("Home");
                                    }
                                },
                                { text: "No" }
                            ]
                        );
                    }}
                />

            </View>
        </View>
    );
};

export default Edit;
