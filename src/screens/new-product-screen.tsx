import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AppShell } from '../components/app-shell';
import { Icon } from '../components/icon';
import { useMarketplace } from '../context/marketplace-context';
import { parsePrice, type NewProduct } from '../types/marketplace';

type FormValues = {
  name: string;
  category: string;
  price: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialForm: FormValues = {
  name: '',
  category: '',
  price: '',
  description: '',
};

export default function NewProductScreen() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const { addProduct } = useMarketplace();

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function publishProduct() {
    const priceValue = parsePrice(values.price);
    const nextErrors: FormErrors = {};

    if (values.name.trim().length < 3) {
      nextErrors.name = 'Informe um nome com pelo menos 3 caracteres.';
    }
    if (!values.category.trim()) {
      nextErrors.category = 'Escolha uma categoria para o produto.';
    }
    if (!values.price.trim() || !Number.isFinite(priceValue) || priceValue <= 0) {
      nextErrors.price = 'Informe um preço válido, por exemplo 89,90.';
    }
    if (values.description.trim().length < 10) {
      nextErrors.description = 'Conte um pouco mais sobre o produto.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const product: NewProduct = {
      name: values.name.trim(),
      category: values.category.trim(),
      price: priceValue,
      description: values.description.trim(),
    };

    addProduct(product);
    router.replace('/catalog');
  }

  return (
    <AppShell roles={['merchant']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-5 pb-8 pt-5"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar ao painel"
            onPress={() => router.back()}
            className="mb-5 h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
          >
            <Icon name="arrow-left" size={18} color="#F6F4F0" />
          </Pressable>

          <Text className="mb-2 text-[10px] font-bold tracking-[1.8px] text-orange-300">
            CATÁLOGO DA SUA LOJA
          </Text>
          <Text className="text-[26px] font-bold tracking-tight text-white">
            Apresente algo novo.
          </Text>
          <Text className="mt-2 text-sm leading-5 text-muted">
            Uma descrição bem feita ajuda seu produto a encontrar as pessoas
            certas.
          </Text>

          <View className="mt-6 gap-5 rounded-[24px] border border-white/[0.08] bg-card p-4">
            <FormField
              label="Nome do produto"
              value={values.name}
              placeholder="Ex.: Vela de lavanda artesanal"
              onChangeText={(value) => updateField('name', value)}
              error={errors.name}
            />
            <FormField
              label="Categoria"
              value={values.category}
              placeholder="Ex.: Casa e decoração"
              onChangeText={(value) => updateField('category', value)}
              error={errors.category}
            />
            <FormField
              label="Preço"
              value={values.price}
              placeholder="Ex.: 89,90"
              keyboardType="decimal-pad"
              onChangeText={(value) => updateField('price', value)}
              error={errors.price}
            />
            <FormField
              label="Sobre o produto"
              value={values.description}
              placeholder="Conte o que faz este produto especial..."
              onChangeText={(value) => updateField('description', value)}
              error={errors.description}
              multiline
            />

            <View className="flex-row items-start rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
              <Icon name="shield-check" size={16} color="#99958B" />
              <Text className="ml-2.5 flex-1 text-[10px] leading-4 text-muted">
                Os dados serão exibidos no catálogo de demonstração e ainda não
                serão salvos em uma loja online.
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={publishProduct}
            className="mt-5 h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-accent active:opacity-80"
          >
            <Icon name="plus" size={18} color="#fff" />
            <Text className="text-sm font-bold text-white">
              Publicar na demonstração
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppShell>
  );
}

type FormFieldProps = {
  label: string;
  value: string;
  placeholder: string;
  onChangeText: (value: string) => void;
  error?: string;
  keyboardType?: 'default' | 'decimal-pad';
  multiline?: boolean;
};

function FormField({
  label,
  value,
  placeholder,
  onChangeText,
  error,
  keyboardType = 'default',
  multiline = false,
}: FormFieldProps) {
  return (
    <View>
      <Text className="mb-2 text-xs font-semibold text-stone-200">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#77746E"
        keyboardType={keyboardType}
        autoCapitalize={multiline ? 'sentences' : 'words'}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        maxLength={multiline ? 500 : 80}
        className={`rounded-xl border bg-white/[0.03] px-3.5 text-sm text-white ${
          multiline ? 'min-h-[110px] py-3' : 'h-12 py-0'
        } ${error ? 'border-red-400/50' : 'border-white/[0.10]'}`}
      />
      {error ? (
        <Text accessibilityRole="alert" className="mt-1.5 text-[10px] text-red-300">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
