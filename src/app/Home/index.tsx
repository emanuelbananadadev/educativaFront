import {View, Text, Image} from 'react-native'
import { styles } from './styles'
import { Button } from '@/components/Button/indexx'

export  function Home() {
  return(
    <View style={styles.container}>
      <Image source={require("../../assets/emaTeste.jpg")} style={styles.ema}/>
      <Text style={styles.text}>Olá, Educ.Ativa 🎓</Text>

      <Button title='Botão Teste'  onPress={()=>console.log("Teste botão")}/>
    </View>
  )
}

