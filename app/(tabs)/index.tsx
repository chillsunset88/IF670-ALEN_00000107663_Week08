import {router, useLocalSearchParams} from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View, Button } from "react-native";
import {getPosts} from "../../services/api";

export default function Index() {
    const [posts, setPosts] = useState<any[]>([]);
    const params = useLocalSearchParams<{ addedPost?: string }>();
    
    useEffect(() => {
      getAllPosts();
    }, []);

    useEffect(() => {
      if (params.addedPost) {
        try {
          const newPost = JSON.parse(decodeURIComponent(params.addedPost));
          setPosts((current) => [newPost, ...current]);
        } catch (error) {
          console.warn("Unable to parse added post", error);
        }
      }
    }, [params.addedPost]);

    const getAllPosts = () => {
      getPosts().then((res) => {
        if(res.status === 200) {
          setPosts(res.data);
          console.log(res.data);
        }else{
          console.log("error");
        }
      });
    };

    return(
      <View style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 16 }}>Posts</Text>
        <ScrollView contentContainerStyle={{ paddingBottom: 16 }}>
          {posts.map((post) => (
            <Pressable
              key={post.id}
              onPress={() => router.push({ pathname: "/postDetail", params: { id: post.id, userId: post.userId } })}
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 10,
                padding: 14,
                marginBottom: 12,
                backgroundColor: "#fafafa"
              }}
            >
              <Text style={{ fontWeight: "bold", marginBottom: 6 }}>Post Number: {post.id}</Text>
              <Text style={{ fontWeight: "600", marginBottom: 4 }}>Title: {post.title}</Text>
              <Text style={{ color: "#444" }}>{post.body}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={{ marginTop: 8 }}>
          <Button title="Add New Post" onPress={() => router.push("/form")} />
        </View>
      </View>
    )
};
