import React from 'react';
import { View, Text, FlatList, StyleSheet, useWindowDimensions, Image } from 'react-native';
import { globalStyles, COLORS, FONTS } from '../styles/global';

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'High-fidelity audio with active noise cancellation and 40h battery life.',
    price: '$199.99',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '2',
    name: 'Smart Watch Series 9',
    description: 'Track your daily activity, heart rate, sleep quality and stay connected.',
    price: '$349.99',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '3',
    name: 'Mechanical Keyboard',
    description: 'Tactile typing feedback, RGB customizable backlighting, and hot-swappable switches.',
    price: '$129.99',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '4',
    name: 'UltraWide Monitor',
    description: '34-inch curved display, 144Hz refresh rate, perfect for productivity and gaming.',
    price: '$499.99',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60',
  },
];

export default function ProductListScreen() {
  const { width } = useWindowDimensions();
  const numColumns = width > 600 ? 2 : 1;

  const renderItem = ({ item }: { item: Product }) => (
    <View style={[globalStyles.card, localStyles.card, { width: numColumns === 2 ? '48%' : '100%' }]}>
      <Image source={{ uri: item.image }} style={localStyles.image} />
      <View style={localStyles.infoContainer}>
        <Text style={[FONTS.title, localStyles.name]}>{item.name}</Text>
        <Text style={[FONTS.body, localStyles.description]}>{item.description}</Text>
        <View style={localStyles.footer}>
          <Text style={localStyles.price}>{item.price}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={PRODUCTS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        key={numColumns}
        numColumns={numColumns}
        columnWrapperStyle={numColumns === 2 ? localStyles.row : null}
        contentContainerStyle={localStyles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const localStyles = StyleSheet.create({
  listContent: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.border,
  },
  infoContainer: {
    padding: 16,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    marginBottom: 6,
  },
  description: {
    color: COLORS.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});
