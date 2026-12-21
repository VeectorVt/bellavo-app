import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AppShell } from '../components/app-shell';
import { Icon } from '../components/icon';
import { FadeInView, ScalePressable } from '../components/motion';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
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
  const { theme } = useAppTheme();
  const dark = theme === 'dark';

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
          <FadeInView delay={0} offsetY={10}>
            <ScalePressable
              scaleTo={0.9}
              accessibilityRole="button"
              accessibilityLabel="Voltar ao painel"
              onPress={() => router.back()}
              className={`mb-5 h-10 w-10 items-center justify-center rounded-full border ${
                dark
                  ? 'border-white/10 bg-white/[0.04]'
                  : 'border-[#E8E5E0] bg-white'
              }`}
            >
              <Icon
                name="arrow-left"
                size={18}
                color={dark ? '#F6F4F0' : '#242424'}
              />
            </ScalePressable>

            <Text
              className={`mb-2 text-[10px] font-bold tracking-[1.8px] ${
                dark ? 'text-orange-300' : 'text-[#E05800]'
              }`}
            >
              CATÁLOGO DA SUA LOJA
            </Text>
            <Text
              className={`text-[26px] font-bold tracking-tight ${
                dark ? 'text-white' : 'text-[#242424]'
              }`}
            >
              Apresente algo novo.
            </Text>
            <Text
              className={`mt-2 text-sm leading-5 ${
                dark ? 'text-muted' : 'text-[#666666]'
              }`}
            >
              Uma descrição bem feita ajuda seu produto a encontrar as pessoas
              certas.
            </Text>
          </FadeInView>

          <FadeInView delay={90} offsetY={14}>
            <View
              className={`mt-6 gap-5 rounded-[24px] border p-4 ${
                dark
                  ? 'border-white/[0.08] bg-card'
                  : 'border-[#E9E6DF] bg-white'
              }`}
              style={
                dark
                  ? undefined
                  : {
                      shadowColor: '#000',
                      shadowOpacity: 0.05,
                      shadowRadius: 10,
                      shadowOffset: { width: 0, height: 3 },
                      elevation: 2,
                    }
              }
            >
              <FormField
                label="Nome do produto"
                value={values.name}
                placeholder="Ex.: Vela de lavanda artesanal"
                onChangeText={(value) => updateField('name', value)}
                error={errors.name}
                dark={dark}
              />
              <FormField
                label="Categoria"
                value={values.category}
                placeholder="Ex.: Casa e decoração"
                onChangeText={(value) => updateField('category', value)}
                error={errors.category}
                dark={dark}
              />
              <FormField
                label="Preço"
                value={values.price}
                placeholder="Ex.: 89,90"
                keyboardType="decimal-pad"
                onChangeText={(value) => updateField('price', value)}
                error={errors.price}
                dark={dark}
              />
              <FormField
                label="Sobre o produto"
                value={values.description}
                placeholder="Conte o que faz este produto especial..."
                onChangeText={(value) => updateField('description', value)}
                error={errors.description}
                multiline
                dark={dark}
              />
            </View>
          </FadeInView>

          <FadeInView delay={160} offsetY={12}>
            <ScalePressable
              scaleTo={0.97}
              accessibilityRole="button"
              onPress={publishProduct}
              className="mt-5 h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-accent"
              style={{
                shadowColor: '#FF6A00',
                shadowOpacity: 0.35,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 4 },
                elevation: 4,
              }}
            >
              <Icon name="plus" size={18} color="#fff" strokeWidth={2.2} />
              <Text className="text-sm font-bold text-white">
                Publicar produto
              </Text>
            </ScalePressable>
          </FadeInView>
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
  dark: boolean;
};

function FormField({
  label,
  value,
  placeholder,
  onChangeText,
  error,
  keyboardType = 'default',
  multiline = false,
  dark,
}: FormFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View>
      <View className="mb-2 flex-row items-center justify-between">
        <Text
          className={`text-xs font-semibold ${
            dark ? 'text-stone-200' : 'text-[#333333]'
          }`}
        >
          {label}
        </Text>
        {multiline ? (
          <Text
            className={`text-[10px] ${
              dark ? 'text-muted' : 'text-[#888888]'
            }`}
          >
            {value.length}/500
          </Text>
        ) : null}
      </View>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        placeholderTextColor={dark ? '#77746E' : '#999999'}
        keyboardType={keyboardType}
        autoCapitalize={multiline ? 'sentences' : 'words'}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        maxLength={multiline ? 500 : 80}
        className={`rounded-xl border px-3.5 text-sm ${
          multiline ? 'min-h-[110px] py-3' : 'h-12 py-0'
        } ${
          dark
            ? 'bg-white/[0.03] text-white'
            : 'bg-[#FAF9F7] text-[#242424]'
        } ${
          error
            ? 'border-red-400/70'
            : focused
              ? 'border-accent'
              : dark
                ? 'border-white/[0.10]'
                : 'border-[#E5E2DC]'
        }`}
      />
      {error ? (
        <Text
          accessibilityRole="alert"
          className={`mt-1.5 text-[10px] ${
            dark ? 'text-red-300' : 'text-red-600'
          }`}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}
