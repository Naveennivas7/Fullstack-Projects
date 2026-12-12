import Course from './Course';
import HTML from '../assets/htmlimage.png';
import CSS from '../assets/cssimage.png';
import JS from '../assets/jsimage.jpg';

function Courselist(){
    
       const courses=[
        {
            name:"HTML",
            price:"99$",
            rating:4.5,
            image:HTML,
            show:true
        },
        {
            name:"CSS",
            price:"199$",
            rating:4.0,
            image:CSS,
            show:true
        },
        {
            name:"JS",
            price:"299$",
            rating:3.5,
            image:JS,
            show:true
        }
       ]
    //    courses.sort((a,b)=>a.rating-b.rating);

       const courseList=courses.map((course,index)=>
        <Course key={index}
                name={course.name}
                price={course.price}
                rating={course.rating}
                image={course.image}
                show={course.show}/>
    )
    return(
        <>
        {courseList}
        </>
    );
    
}

export default Courselist;