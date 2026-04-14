import { ScrollView, StyleSheet } from 'react-native';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Header title= "la's Isake" desc="CHURRASCARIA LA ELE"/>
      <ProductCard nome="Picanha Amaderada" description="" price={"1 PESSOA R$ 45,00\n2 PESSOAS R$ 60,00"} />
      <ProductCard nome= "Picanha Grossa" description="" price={"2 PESSOA R$ 50,00\n2 PESSOAS R$ 70,00"}/>
      <ProductCard nome= "Pica Anha Normal" description="" price={"1 PESSOA R$ 30,00\n2 PESSOAS R$ 50,00"}/>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: 'rgb(108, 106, 106)',
    paddingBottom: 20,
  },
});