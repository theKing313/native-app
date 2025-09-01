import { useLocalSearchParams, useRouter } from "expo-router";
import { View, Text, ScrollView, Image, Button, Linking } from "react-native";
import styled from "styled-components/native";
// const ScrollView = styled.View`
//   flex-direction: row;
//   margin: 10px;
//   background-color: #fff;
//   border-radius: 10px;
//   overflow: hidden;
//   elevation: 2;
// `;
export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // ✅ тут будет id из URL
  const router = useRouter();

  if (!id) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Новость не найдена</Text>
      </View>
    );
  }

  const article = JSON.parse(decodeURIComponent(id));
  // alert(JSON.stringify(article));

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
      <Button title="Назад" onPress={() => router.canGoBack()} />

      {article.url ? (
        <Image
          source={{
            uri: article.urlToImage || "https://via.placeholder.com/150",
          }}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : null}

      <Text style={{ fontSize: 20, fontWeight: "bold" }}>{article.title}</Text>
      <Text style={{ marginVertical: 8, color: "gray" }}>
        {article.author || "Без автора"} • {article.publishedAt}
      </Text>
      <Text>{article.content || article.description}</Text>

      {article.url ? (
        <Button
          title="Открыть в браузере"
          onPress={() => Linking.openURL(article.url)}
        />
      ) : null}
    </ScrollView>
  );
}
