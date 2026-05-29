import { useEffect, useState } from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');

const getQuote = async () => {
  try {
    const response = await fetch('http://api.quotable.io/random');

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    setQuote(data.content);
    setAuthor(data.author);
  } catch (error) {
    console.log(error);

    setQuote('Ошибка получения цитаты');
    setAuthor('');
  }
};


  useEffect(() => {
    getQuote();
  }, []);

  const shareQuote = async () => {
    await Share.share({
      message: `"${quote}" — ${author}`,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Случайная цитата</Text>

      <Text style={styles.quote}>“{quote}”</Text>

      <Text style={styles.author}>— {author}</Text>

      <Pressable style={styles.button} onPress={getQuote}>
        <Text style={styles.buttonText}>Новая цитата</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={shareQuote}>
        <Text style={styles.buttonText}>Поделиться</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f5f7',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  quote: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
  },
  author: {
    fontSize: 18,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#2f80ed',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
});
