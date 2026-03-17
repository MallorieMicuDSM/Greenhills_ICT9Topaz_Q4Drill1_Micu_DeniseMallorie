function identify_consumption() {     
    let elec = Number (document.getElementById('elec_level').value);
   
    switch (true) {
        case (elec <= 100): 
            document.getElementById('display1').innerHTML = 'Consumption : Lifeline Consumer'
            break;
        case (elec >= 101 && elec <= 200):
            document.getElementById('display1').innerHTML = 'Consumption : Low Consumption';
            break;
        case (elec >= 201 && elec <= 300):
            document.getElementById('display1').innerHTML = 'Consumption : Average Consumption';
            break;
        case (elec >= 301 && elec <= 500):
            document.getElementById('display1').innerHTML = 'Consumption : High Consumption';
            break;
        case (elec >= 500):
            document.getElementById('display1').innerHTML = 'Consumption : Very High Consumption';
            break;
        

        default:
            document.getElementById('display1').innerHTML = 'Invalid Input. Try again;'
            break;
    }
    
}