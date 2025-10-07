class ServiceCelFah{
     ConvertCelToFah(celsius){
        if(isNaN(celsius)){
        throw new Error("Favor informar somente numeros")
        }
        return (celsius * 9/5 + 32 )
    }
    ConvertFahToCel(){

    }

}