
import {findUser} from "../model/data.js";
const btnpayer=document.getElementById('payer');
btnpayer.addEventListener("click",payer);

function payer(mail,pass){
    return new Promise((resolve,reject)=>{
        user=findUser(mail,pass,montant);
        if(!user ){
            reject('${mail} not found ');
        }
            function verifierSolde(){
                return new Promise((resolve,reject)=>{
                if(user.compte.solde<montant){
                    reject('solde insuffisante!');
                }else{
                    resolve('solde suffisante')
                     }
                });
            } 
            verifierSolde()
            .then(() => {
                
                const date = new Date().toLocaleDateString();
                user.transaction.unshift({ type: "-", name: "Paiement service", date, montant });

               
                user.compte.solde -= montant;

              
                const currentUser = JSON.parse(sessionStorage.getItem("currentuser"));
                if(currentUser && currentUser.email === mail){
                    sessionStorage.setItem("currentuser", JSON.stringify(user));
                }

                resolve(`Paiement de ${montant} ${user.compte.devise} effectué avec succès !`);
              })
            .catch(err => reject(err));
          
    });
  }