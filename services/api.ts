import axios from "axios";

const ENV = (process.env.EXPO_PUBLIC_API_URL ?? "https://jsonplaceholder.typicode.com/")
  .trim()
  .replace(/^"|"$/g, "");

export const getPosts = async () => {
    return axios.get(ENV+"posts");
}

export const getPostDetail = async (id: number) => {
    return axios.get(ENV+"posts/"+id);
}

export const getUserDetail = async (id: number) => {
    return axios.get(ENV+"users/"+id);
}

export const getComments = async (postId: number) => {
    return axios.get(ENV+"posts/"+postId+"/comments");
}

export const postData = (data: {
    title: string;
    body: string;
    userId: number;
}) => {
    return axios.post(ENV+"posts", data);
}