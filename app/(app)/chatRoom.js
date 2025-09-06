import {
    View,
    TextInput,
    TouchableOpacity,
    Alert,
    KeyboardAvoidingView,
    Keyboard,
} from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ChatRoomHeader from '../../components/ChatRoomHeader';
import MessageList from '../../components/MessageList';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Feather } from '@expo/vector-icons';
import CustomKeyboardView from '../../components/CustomKeyboardView';
import { useAuth } from '../../context/authContext';
import { getRoomId } from '../../utils/common';
import {
    addDoc,
    collection,
    doc,
    onSnapshot,
    orderBy,
    query,
    setDoc,
    Timestamp,
} from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export default function ChatRoom() {
    const item = useLocalSearchParams();
    const { user } = useAuth();
    const router = useRouter();

    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const inputRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        createRoomIfNotExists();

        let roomId = getRoomId(user?.userId, item?.userId);
        const docRef = doc(db, 'rooms', roomId);
        const messageRef = collection(docRef, 'messages');
        const q = query(messageRef, orderBy('createdAt', 'asc'));

        const unsub = onSnapshot(q, (snapshot) => {
            const allMessages = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setMessages(allMessages);

            // Scroll ke bawah otomatis ketika ada pesan baru
            if (scrollRef.current) {
                setTimeout(() => scrollRef.current.scrollToEnd({ animated: true }), 100);
            }
        });

        return () => unsub(); // Hentikan listener saat unmount
    }, []);

    const createRoomIfNotExists = async () => {
        const roomId = getRoomId(user?.userId, item?.userId);
        await setDoc(doc(db, 'rooms', roomId), {
            roomId,
            createdAt: Timestamp.fromDate(new Date()),
        }, { merge: true });
    };

    const handleSendMessage = async () => {
        const message = inputText.trim();
        if (!message) return;

        try {
            const roomId = getRoomId(user?.userId, item?.userId);
            const docRef = doc(db, 'rooms', roomId);
            const messagesRef = collection(docRef, 'messages');

            await addDoc(messagesRef, {
                userId: user?.userId,
                text: message,
                profileUrl: user?.profileUrl,
                senderName: user?.username,
                createdAt: Timestamp.fromDate(new Date()),
            });

            setInputText('');
            if (inputRef.current) inputRef.current.clear();

            // Tutup keyboard setelah kirim pesan
            Keyboard.dismiss();
        } catch (err) {
            Alert.alert('Message', err.message);
        }
    };

    return (
        <CustomKeyboardView inChat={true} keyboardOffset={hp(2)}>
            <View className="flex-1 bg-white">
                <StatusBar style="dark" />
                <ChatRoomHeader user={item} router={router} />

                <View className="h-3 border-b border-neutral-300" />

                {/* Daftar pesan */}
                <View className="flex-1">
                    <MessageList
                        ref={scrollRef}
                        messages={messages}
                        currentUser={user}
                    />
                </View>

                {/* Input pesan */}
                <View style={{ marginBottom: hp(2) }} className="pt-2">
                    <View className="flex-row mx-3 justify-between bg-white border p-2 border-neutral-300 rounded-full pl-5">
                        <TextInput
                            ref={inputRef}
                            value={inputText}
                            onChangeText={setInputText}
                            placeholder="Type message..."
                            style={{ fontSize: hp(2) }}
                            className="flex-1 mr-2"
                            onSubmitEditing={handleSendMessage}
                            returnKeyType="send"
                        />
                        <TouchableOpacity
                            onPress={handleSendMessage}
                            className="bg-neutral-200 p-2 mr-[1px] rounded-full"
                        >
                            <Feather name="send" size={hp(2.7)} color="#737373" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </CustomKeyboardView>
    );
}
