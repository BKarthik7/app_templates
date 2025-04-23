import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
    return (
        <View>
            <Text style={styles.title}>Welcome to My App</Text>
            <Text style={styles.subtitle}>This is a simple example.</Text>
        </View>
    )
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#ffffff",
	},
	title: {
		fontSize: 32,
		fontWeight: "bold",
		color: "#333333",
		marginBottom: 10,
	},
	subtitle: {
		fontSize: 18,
		color: "#666666",
	},
});
