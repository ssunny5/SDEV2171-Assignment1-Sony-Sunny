import { StyleSheet, Text, TextInput, View, type TextInputProps} from "react-native";

type FormFieldProps = TextInputProps & {
    label: string;
};

export default function FormField({
    label,
    ...props
}: FormFieldProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={styles.input}
                {...props}
            />
        </View>
    );    
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },

    label: {
        fontSize: 16,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 4,            
    },
    
    input: {
        backgroundColor: "#EEF2E5",
        borderWidth: 1,
        borderColor: "#D9E2CC",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: "#111827",
    },

});