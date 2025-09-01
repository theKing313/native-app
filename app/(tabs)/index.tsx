import React, { useEffect, useState } from "react";
import {
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  View,
  Text,
} from "react-native";
import styled from "styled-components/native";
import { useRouter } from "expo-router";
import { getTopHeadlines } from "../../api/api";
import { SearchBar } from "@/components/SearchBar";

const NewsCard = styled.View`
  flex-direction: row;
  margin: 10px;
  background-color: #fff;
  border-radius: 10px;
  overflow: hidden;
  elevation: 2;
`;

const NewsText = styled.View`
  flex: 1;
  padding: 10px;
`;

const Title = styled.Text`
  font-size: 16px;
  font-weight: bold;
`;

const Source = styled.Text`
  font-size: 12px;
  color: gray;
  margin-top: 5px;
`;
const Screen = styled.View`
  flex: 1;
  background-color: #f4f4f5;
`;
const LoadMoreBtn = styled.TouchableOpacity<{ disabled?: boolean }>`
  opacity: ${({ disabled }: { disabled?: boolean }) => (disabled ? 0.6 : 1)};
  background-color: #2563eb;
  padding: 12px 16px;
  border-radius: 12px;
  display: flex;
  max-width: 200px;
  align-items: center;
  justify-content: center;
  margin: 20px auto;
`;
const BtnText = styled.Text`
  color: #fff;
  font-weight: 600;
`;
const CategoriesWrapper = styled.View`
  flex-direction: row;
  justify-content: space-around;
  margin: 10px;
`;

const CategoryBtn = styled.TouchableOpacity<{ active?: boolean }>`
  padding: 8px 16px;
  border-radius: 20px;
  background-color: ${({ active }: { active?: boolean }) =>
    active ? "#2563eb" : "#e5e7eb"};
`;

const CategoryText = styled.Text<{ active?: boolean }>`
  color: ${({ active }: { active?: boolean }) => (active ? "#fff" : "#000")};
  font-weight: 500;
`;

export default function HomeScreen() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [category, setCategory] = useState<string | undefined>(undefined);
  const fetchNews = async (reset = false) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTopHeadlines(page, category);

      if (!data || data.length === 0) {
        setHasMore(false);
        return;
      }

      if (reset) {
        setArticles(data);
      } else {
        setArticles((prev) => [...prev, ...data]);
      }
    } catch (err: any) {
      console.log(err);
      setError("Ошибка загрузки новостей. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchNews(true);
  }, [category]);
  useEffect(() => {
    fetchNews();
  }, [page]);

  const onPressLoadMore = () => {
    setPage((prev) => prev + 1);
    fetchNews();
    if (articles.length >= 50) {
      setHasMore(false);
    } else {
      setHasMore(true);
    }
  };
  const handleSearchBar = (query: string) => {
    localStorage.setItem("searchResults", JSON.stringify(query));
    setArticles([...query]);
  };

  return (
    <Screen style={{ backgroundColor: "#f0f0f0" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", margin: 10 }}>
        Top Headlines
      </Text>
      <CategoriesWrapper>
        {["technology", "sports", "politics"].map((cat) => (
          <CategoryBtn
            key={cat}
            active={category === cat}
            onPress={() => {
              setCategory(cat);
              setPage(1);
            }}
          >
            <CategoryText active={category === cat}>{cat}</CategoryText>
          </CategoryBtn>
        ))}
      </CategoriesWrapper>
      {error && (
        <Text style={{ color: "red", textAlign: "center", marginBottom: 10 }}>
          {error}
        </Text>
      )}
      <FlatList
        data={articles}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push(
                `/article/${encodeURIComponent(JSON.stringify(item))}`
              )
            }
          >
            <NewsCard>
              {item.url ? (
                <Image
                  source={{
                    uri: item.urlToImage || "https://via.placeholder.com/150",
                  }}
                  style={{ width: 100, height: 100 }}
                />
              ) : null}
              <NewsText>
                <Title>{item.title}</Title>
                <Source>{item.name}</Source>
                <Source>
                  {String.prototype.slice.call(item.description, 0, 100) +
                    "..."}
                </Source>
                <Source>* {item.publishedAt}</Source>
              </NewsText>
            </NewsCard>
          </TouchableOpacity>
        )}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? (
            <ActivityIndicator size="large" color="#0000ff" />
          ) : (
            <LoadMoreBtn onPress={onPressLoadMore} disabled={!hasMore}>
              <BtnText>
                {hasMore ? "Загрузить ещё" : "Больше новостей нет"}
              </BtnText>
            </LoadMoreBtn>
          )
        }
        showsHorizontalScrollIndicator={false}
        horizontal={false}
      />
      <SearchBar onSearch={handleSearchBar} />
    </Screen>
  );
}
