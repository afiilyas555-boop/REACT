import React from "react";
export default class JeuDe extends React.Component{
constructor(props){
    super(props)
    this.state={face:0,
        nbEssai:0,
        fin:false,
        textBtn:'jouer'
 
    }
 
}
 
jouer(){
    let f=Math.floor(Math.random() * 6) + 1;
    if(f==this.props.faceCacher)
    this.setState({...this.state,
                    face:f,
                    nbEssai:this.state.nbEssai+1,
                    fin:true,
                    textBtn:"Demarrer"})
    else
        this.setState({...this.state,face:f,nbEssai:this.state.nbEssai+1})
 
}
 
render(){
    return <div>
        <h1>Jeu de Dé..</h1>
        <h2>face: {this.state.face}</h2>
        <p>Nombre d'essais: {this.state.nbEssai}</p>
        <button onClick={()=>this.jouer()}>{this.state.textBtn}</button>
        {(this.state.fin)&&<h2>Bravo vous avez trouvez la face cachée.....</h2>}
    </div>
}
 
}
 