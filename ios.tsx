import{
    FlatList,
    stylesheet,
    Text,
    view,


} from "react-native";
import { products} from "../../dtaa/products";

export default function IosScreen(){

    return(
        <View style={stylesheet.container}>
            <Text style={stylesheet.title}>
                IOS Products
            </Text>
        </View>

        <FlatList
        data={products.ios}\
        keyExtractor={(item)=>item.id}
        renderItem={({item}) => (
        <View style={stylesheet.card}>
            <Text style={stylesheet.productName}>
                {item.name}
            </Text>
            

           <text style
