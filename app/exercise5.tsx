import React, { useState } from 'react';
import { View, Image, FlatList, Modal, TouchableOpacity, StyleSheet, Dimensions, ScrollView } from 'react-native';

const images = Array.from({ length: 30 }, (_, i) => `https://picsum.photos/id/${i + 10}/200/200`);

const { width, height } = Dimensions.get('window');

export default function Exercise5() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const renderItem = ({ item, index }: { item: string, index: number }) => (
    <TouchableOpacity onPress={() => setSelectedImageIndex(index)}>
      <Image source={{ uri: item }} style={styles.thumbnail} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        numColumns={3}
      />
      <Modal visible={selectedImageIndex !== null} transparent={true}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedImageIndex(null)}>
            <Text style={styles.closeText}>X</Text>
          </TouchableOpacity>
          {selectedImageIndex !== null && (
            <ScrollView
              horizontal
              pagingEnabled
              contentOffset={{ x: selectedImageIndex * width, y: 0 }}
              onMomentumScrollEnd={(ev) => {
                const newIndex = Math.round(ev.nativeEvent.contentOffset.x / width);
                setSelectedImageIndex(newIndex);
              }}
            >
              {images.map((img, i) => (
                <Image key={i} source={{ uri: img }} style={styles.fullImage} resizeMode="contain" />
              ))}
            </ScrollView>
          )}
        </View>
      </Modal>
    </View>
  );
}

import { Text } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  thumbnail: {
    width: width / 3,
    height: width / 3,
    margin: 1,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: width,
    height: height,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
    padding: 10,
  },
  closeText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
