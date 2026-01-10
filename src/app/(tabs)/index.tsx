import { Image } from 'expo-image';
import { View, FlatList, Text } from 'react-native';
import { useState, useEffect } from 'react';
const waifus=[
  {id: '1', name: 'Marin Kitagawa'},
  {id: '2', name: 'Zero Two'},
  {id: '3', name: 'Asuka Langley Soryu'},
]



export default function HomeScreen() {

  const [device, setDevice] = useState("");

  useEffect(() => {
    console.log("Selected device:", device);
  }, [device]);

  return (
    <View>
      <Image
        source={require('@/assets/images/profilepic.jpg')}
        style={{ width: 100, height: 100 }}
      />
      <Text style={{color: "yellow"}}>{device}</Text>
      <FlatList
        data={waifus}
        renderItem={
          ({item}) => (<Text onPress={() => setDevice(item.name)} style={{color: "white"}}>{item.name}</Text>)
        }
      />
    </View>
  )

};