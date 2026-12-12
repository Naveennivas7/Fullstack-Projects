import Styles from './course.module.css';
import propTypes from 'prop-types';

const course1="HTML";


    


function Course(props){

   function Buycourse(discount,e){
        console.log(props.name," course purchased with", discount, "% discount");
        console.log(e);

    }


    if(props.show==true){
    return(
        <div className={Styles.card}>
            <img src={props.image} alt={course1} />
            <h2>{props.name}</h2>
            <p>{props.price}</p>
            <button onClick={ (event)=>Buycourse(20,event) }>Buy Now</button>
        </div>
        
    );
}
}

Course.defaultProps={
    name:"No Course",
    price:"Free",
    rating:"0",
}

Course.propTypes={
    name:propTypes.string,
    price:propTypes.string,
    rating:propTypes.number,
    show:propTypes.bool
};

export default Course;