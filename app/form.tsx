import React from "react";
import { KeyboardAvoidingView, Platform, TextInput, ScrollView, Text, View, Button, Alert } from "react-native";
import { router } from "expo-router";
import { postData } from "../services/api";
import { useState } from "react";

export default function PostData() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [userId, setUserId] = useState("1");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async () => {
        if (!title.trim() || !body.trim()) {
            Alert.alert("Error", "Title and body are required");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const response = await postData({
                title: title.trim(),
                body: body.trim(),
                userId: Number(userId) || 1,
            });

            if (response.status === 201) {
                setMessage("Post created successfully.\nID: " + response.data.id);
                Alert.alert("Success", "Post created successfully");
                setTitle("");
                setBody("");
                setUserId("1");
                router.push({
                    pathname: "/",
                    params: {
                        addedPost: encodeURIComponent(JSON.stringify(response.data)),
                    },
                });
                return;
            }

            Alert.alert("Error", "Unable to create post");
        } catch (error) {
            Alert.alert("Error", "Failed to create post. Check your connection.");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        router.push("/");
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: "#fff" }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
                <Text style={{ fontSize: 26, fontWeight: "bold", marginBottom: 20 }}>Add New Post</Text>

                <View style={{ marginBottom: 16 }}>
                    <Text style={{ marginBottom: 8, fontWeight: "600" }}>Title</Text>
                    <TextInput
                        placeholder="Enter title"
                        value={title}
                        onChangeText={setTitle}
                        style={{
                            borderWidth: 1,
                            borderColor: "#ccc",
                            borderRadius: 10,
                            padding: 12,
                            backgroundColor: "#fafafa",
                            color: "#000"
                        }}
                    />
                </View>

                <View style={{ marginBottom: 16 }}>
                    <Text style={{ marginBottom: 8, fontWeight: "600" }}>Body</Text>
                    <TextInput
                        placeholder="Enter body"
                        value={body}
                        onChangeText={setBody}
                        multiline
                        style={{
                            borderWidth: 1,
                            borderColor: "#ccc",
                            borderRadius: 10,
                            padding: 12,
                            height: 140,
                            textAlignVertical: "top",
                            backgroundColor: "#fafafa",
                            color: "#000"
                        }}
                    />
                </View>

                <View style={{ marginBottom: 24 }}>
                    <Text style={{ marginBottom: 8, fontWeight: "600" }}>User ID</Text>
                    <TextInput
                        placeholder="1"
                        value={userId}
                        onChangeText={setUserId}
                        keyboardType="numeric"
                        style={{
                            borderWidth: 1,
                            borderColor: "#ccc",
                            borderRadius: 10,
                            padding: 12,
                            backgroundColor: "#fafafa",
                            color: "#000"
                        }}
                    />
                </View>

                {message ? (
                    <View style={{ marginBottom: 20, padding: 12, backgroundColor: "#e6ffed", borderRadius: 10, borderWidth: 1, borderColor: "#b7eb8f" }}>
                        <Text style={{ color: "#237804" }}>{message}</Text>
                    </View>
                ) : null}

                <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
                    <View style={{ flex: 1 }}>
                        <Button title={loading ? "Submitting..." : "Submit"} onPress={handleSubmit} disabled={loading} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Button title="Cancel" onPress={handleCancel} color="red" disabled={loading} />
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
    