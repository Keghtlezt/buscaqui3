import { Text, TouchableOpacity, TouchableOpacityProps, StyleProp, ViewStyle, TextStyle } from "react-native"
import { styles } from "./styles"

type Props = TouchableOpacityProps & {
    title: string
    style?: StyleProp<ViewStyle>
    textStyle?: StyleProp<TextStyle>
}

export function Button({ title, style, textStyle, ...rest }: Props){
    return(
        <TouchableOpacity 
            activeOpacity={0.5} 
            style={[styles.button, style]} 
            {...rest}
        >
            <Text style={[styles.title, textStyle]}>{title}</Text>
        </TouchableOpacity>
    )
}
