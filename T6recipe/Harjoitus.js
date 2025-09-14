import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, 
  ActivityIndicator, TextInput, FlatList, View, Image } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native';

export default function Harjoitus() {
  const [keyword, setKeyword] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = () => {
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`)
    .then(response => {
      if (!response.ok)
        throw new Error("Error in fetch:"+response.statusText);
      return response.json()
    })
    .then(data => setRepositories(data.meals))
    .catch(err => console.error(err))
    .finally(() => setLoading(false));
  }

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
         style={{fontSize: 18, width: 200}}
         placeholder='keyword'
         value={keyword}
         onChangeText={text => setKeyword(text)}
      />
      <Button title="Find" onPress={handleFetch} />      

      {loading && <ActivityIndicator size="large" />}

      <FlatList 
      style={{margin: "8%", paddingRight: 50, paddingLeft: 50,}}
        data={repositories}
        keyExtractor={(item) => item.idMeal}
        renderItem={({item}) => 
          <View>
            <Text style={{fontSize:18, fontWeight: "bold"}}>
              {item.strMeal}
            </Text>
            <Image 
              style={{width:250, height: 100}}
              source={{uri: item.strMealThumb}}
            />
          </View>}
      />
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',

  },
});
