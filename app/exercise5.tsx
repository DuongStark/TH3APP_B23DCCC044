import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Dimensions, FlatList, Image, Modal, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const images = Array.from({ length: 30 }, (_, i) => `https://picsum.photos/id/${i + 10}/400/400`);

const { width, height } = Dimensions.get('window');
const SPACING = 2;
const ITEM_SIZE = width / 3 - SPACING * 2;

export default function Exercise5() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const renderItem = ({ item, index }: { item: string, index: number }) => (
    <TouchableOpacity 
      onPress={() => setSelectedImageIndex(index)}
      activeOpacity={0.8}
      style={styles.imageContainer}
    >
      <Image source={{ uri: item }} style={styles.thumbnail} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Gallery</Text>
      </View>
      <FlatList
        data={images}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        numColumns={3}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />
      <Modal visible={selectedImageIndex !== null} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <StatusBar barStyle="light-content" />
          <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedImageIndex(null)}>
            <Ionicons name="close-circle" size={40} color="white" />
          </TouchableOpacity>
          
          {selectedImageIndex !== null && (
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              contentOffset={{ x: selectedImageIndex * width, y: 0 }}
              onMomentumScrollEnd={(ev) => {
                const newIndex = Math.round(ev.nativeEvent.contentOffset.x / width);
                setSelectedImageIndex(newIndex);
              }}
            >
              {images.map((img, i) => (
                <View key={i} style={styles.fullImageContainer}>
                  <Image source={{ uri: img }} style={styles.fullImage} resizeMode="contain" />
                </View>
              ))}
            </ScrollView>
          )}
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {selectedImageIndex !== null ? `${selectedImageIndex + 1} / ${images.length}` : ''}
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  listContent: {
    padding: SPACING,
  },
  columnWrapper: {
    gap: SPACING * 2,
  },
  imageContainer: {
    marginBottom: SPACING * 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  thumbnail: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    backgroundColor: '#eee',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImageContainer: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: width,
    height: height * 0.8,
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
  },
  footerText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
