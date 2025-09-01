// components/SearchBar.tsx
import { getTopHeadlines } from "@/api/api";
import { useDebounce } from "@/hooks/useDebounce";
import React, { useState } from "react";
import styled from "styled-components/native";
import { useQuery } from "@tanstack/react-query";
const Container = styled.View`
  flex-direction: row;
  margin: 10px;
  background: #fff;
  border-radius: 10px;
  padding: 5px;
  elevation: 2;
`;

const Input = styled.TextInput`
  flex: 1;
  font-size: 16px;
  padding: 8px;
`;

const Btn = styled.TouchableOpacity`
  padding: 10px 16px;
  background: #2563eb;
  border-radius: 8px;
  justify-content: center;
`;

const BtnText = styled.Text`
  color: white;
  font-weight: 600;
`;

type Props = {
  onSearch: (query: string) => void;
};

export const SearchBar: React.FC<Props> = ({ onSearch }) => {
  const [value, setValue] = useState("");
  const debouncedSearch = useDebounce(value, 300);
  console.log(debouncedSearch);
  const {
    data: searchResults = { result: [], count: 0 },
    isLoading: isProductsLoading,
  } = useQuery<any, Error>({
    queryKey: ["products", { search: debouncedSearch, limit: 20 }],
    queryFn: async ({ queryKey }) => {
      const [, info] = queryKey as [string, { search: string; limit: number }];
      const response = await getTopHeadlines(1, undefined, info.search);
      return response ?? [];
    },
    enabled: !!debouncedSearch,
  });
  return (
    <Container>
      <Input
        placeholder="Поиск новостей..."
        value={value}
        onChangeText={setValue}
      />
      <Btn onPress={() => onSearch(searchResults)}>
        <BtnText>Поиск</BtnText>
      </Btn>
    </Container>
  );
};
