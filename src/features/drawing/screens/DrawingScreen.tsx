
import React, { useState } from 'react';

import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import DrawingCanvas from '../components/DrawingCanvas';
import BrushSizeSlider from '../components/BrushSizeSlider';
import ColorPalette from '../components/ColorPalette';
import ToolSelector from '../components/ToolSelector';

import { pickImageFromGallery } from '../utils/imagePicker.utils';

import type {
    DrawingTool,
    BackgroundImage,
} from '../types/drawing.types';

export default function DrawingScreen() {
    const [brushSize, setBrushSize] = useState(5);
    const [brushColor, setBrushColor] = useState('#171717');

    const [selectedTool, setSelectedTool] =
        useState<DrawingTool>('pen');

    // Stores the image selected from Gallery
    const [backgroundImage, setBackgroundImage] =
        useState<BackgroundImage | null>(null);

    // Opens the Android Gallery
    const handleAddBackground = async () => {
        try {
            const asset = await pickImageFromGallery();

            // User cancelled image selection
            if (!asset) {
                return;
            }

            if (!asset.width || !asset.height) {
                Alert.alert(
                    'Image Error',
                    'Could not read the selected image dimensions.',
                );
                return;
            }

            const image: BackgroundImage = {
                uri: asset.uri!,
                sourceWidth: asset.width,
                sourceHeight: asset.height,
            };

            setBackgroundImage(image);

            Alert.alert(
                'Image Selected',
                'Your background image has been selected successfully.',
            );
        } catch (error) {
            Alert.alert(
                'Image Picker Error',
                'Something went wrong while selecting the image.',
            );

            console.error(error);
        }
    };

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <Text style={styles.title}>My Drawing</Text>

                <Pressable
                    style={styles.addImageButton}
                    onPress={handleAddBackground}
                >
                    <Text style={styles.addImageButtonText}>
                        + Add Background
                    </Text>
                </Pressable>
            </View>

            {backgroundImage && (
                <Text style={styles.imageStatus}>
                    Background image selected
                </Text>
            )}

            <View style={styles.canvasContainer}>
                <DrawingCanvas
                    brushSize={brushSize}
                    brushColor={brushColor}
                    selectedTool={selectedTool}
                    backgroundImage={backgroundImage}
                />
            </View>

            <ToolSelector
                selectedTool={selectedTool}
                onSelectTool={setSelectedTool}
            />

            <BrushSizeSlider
                value={brushSize}
                onChange={setBrushSize}
                min={1}
                max={40}
            />

            <ColorPalette
                selectedColor={brushColor}
                onSelectColor={setBrushColor}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F2F2F2',
    },

    header: {
        minHeight: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },

    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#171717',
    },

    addImageButton: {
        backgroundColor: '#2878D0',
        paddingHorizontal: 12,
        paddingVertical: 9,
        borderRadius: 8,
    },

    addImageButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '600',
    },

    imageStatus: {
        color: '#22A06B',
        fontSize: 12,
        marginHorizontal: 20,
        marginBottom: 6,
    },

    canvasContainer: {
        flex: 1,
        margin: 12,
        marginTop: 0,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        overflow: 'hidden',
    },
});
