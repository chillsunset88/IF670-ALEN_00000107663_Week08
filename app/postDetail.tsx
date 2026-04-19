import { getPostDetail, getUserDetail, getComments } from "../services/api";
import { useLocalSearchParams  } from "expo-router";    
import { useEffect, useState } from "react";
import { Text, View, ScrollView } from "react-native";

export default function PostDetail() {
    const { id } = useLocalSearchParams<{ id: string}>();
    const { userId } = useLocalSearchParams<{ userId: string}>();
    const [post, setPost] = useState<any>(null);
    const [user, setUser] = useState<any>(null);
    const [comments, setComments] = useState<any[]>([]);

    useEffect(() => {
        if (id) {
            getPostDetailData();
            getUserData();
            getCommentsData();
        }
    },[]);

    const getUserData = () => {
        getUserDetail(Number(userId)).then((res) => {
            if(res.status === 200) {
                setUser(res.data);
                console.log(res.data);
            }else{
                console.log("error");
            }
        });
    };

    const getPostDetailData = () => {
        getPostDetail(Number(id)).then((res) => {
            if(res.status === 200) {
                setPost(res.data);
                console.log(res.data);
            }else{
                console.log("error");
            }
        });
    };

    const getCommentsData = () => {
        getComments(Number(id)).then((res) => {
            if(res.status === 200) {
                setComments(res.data);
                console.log(res.data);
            }else{
                console.log("error");
            }
        });
    };

    return(
        <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>
            <View style={{ alignItems: "center", marginBottom: 24 }}>
                <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 22, marginBottom: 8 }}>{post?.title}</Text>
                <Text style={{ textAlign: "center", color: "#555", marginBottom: 16 }}>{post?.body}</Text>
            </View>

            <View style={{ padding: 16, borderWidth: 1, borderColor: "#ccc", borderRadius: 10, backgroundColor: "#fafafa" }}>
                <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Post Created By</Text>
                <Text style={{ marginBottom: 4 }}>Name: {user?.name}</Text>
                <Text>Email: {user?.email}</Text>
            </View>

            <Text style={{ fontWeight: "bold", fontSize: 18, marginTop: 24, marginBottom: 12 }}>Comments</Text>
            {comments.map((comment) => (
                <View key={comment.id} style={{ marginBottom: 12, padding: 14, borderWidth: 1, borderColor: "#ddd", borderRadius: 10, backgroundColor: "#f7f7f7" }}>
                    <Text style={{ fontWeight: "bold", marginBottom: 4 }}>{comment.name}</Text>
                    <Text style={{ color: "#666", marginBottom: 8 }}>{comment.email}</Text>
                    <Text style={{ color: "#333" }}>{comment.body}</Text>
                </View>
            ))}
        </ScrollView>
    );
};