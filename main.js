//creo un ciclo per tutti i numeri da 1 a 100
// all'interno seleziono: 
// i numeri multipli di 3 e 5 (oppure di 15) e per ognuno stampo in console 'fizzbuzz'
// i numeri multipli di 3 e per ognuno stampo in console 'fizz'
// i numeri multipli di 5 e per ognuno stampo in console 'buzz'
//  i numeri restanti con else e li stampo in console 


for (let i=1; i <= 100; i++){
    
    if ( i % 3 == 0 && i % 5 == 0)
        console.log('fizzbuzz')
    else if (i % 3 == 0)
        console.log('fizz')
    else if (i % 5 == 0)
        console.log('buzz')
    else
        console.log(i);
}