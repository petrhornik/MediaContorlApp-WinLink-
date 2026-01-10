import { Text, View, Button} from "react-native";

export default function DevicePresets() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>New Tab Page :</Text>
            <Button title="Click Me" onPress={() => alert('Button Pressed!')} />
        </View>
    )
}
