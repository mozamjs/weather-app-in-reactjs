import React, { useState, useRef } from "react"
import axios from "axios";
import Card from "./Card";

const Weather = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    //use ref for getting form value
    const inputRef = useRef(null);

    // const getWeather = async (e)=>{
    //     e.preventDefault();
    //     setLoading(true);

    //     const key = 'b4db485d7c4c485fa6d84351232508'

    //     try{
    //         const res = await fetch(
    //             `https://api.weatherapi.com/v1/current.json?key=${key}&q=${inputRef.current.value}&aqi=no`
    //         );
    //         const result = await res.json();

    //         if(result.error){
    //             alert("city not found")


    //         }else{
    //             console.log(result)
    //             setData([result, ...data]);
    //         }
    //         inputRef.current.value = "";

    //     }catch(err){
    //         alert("something went wrong");
    //     }

    //     setLoading(false);
    // };



    const getWeather = async (e) => {
        e.preventDefault();
        setLoading(true);

        const key = 'b4db485d7c4c485fa6d84351232508'

        try {
            const res = await axios.get(
                `https://api.weatherapi.com/v1/current.json?key=${key}&q=${inputRef.current.value}&aqi=no`
            );

            setData([res.data, ...data]);

        } catch (err) {
            alert("city not found");
        }

        setLoading(false);
    };



    return (
        <div className="container">
            <h1 className="title">Weather App</h1>

            <form onSubmit={getWeather}>
                <input ref={inputRef} placeholder="Enter city name" />
                <button type="submit">{loading ? "Loading..." : "show weather"}</button>
            </form>

            {data.length > 0
                ? data.map((item, index) => {
                    return <Card key={item.location.name + item.location.localtime} weather={item} />
                })
                : <p className="msg">search weather</p>
            }
        </div>
    );
};
export default Weather;


// axios version

// import axios from "axios";

// const getWeather = async (e) => {
//   e.preventDefault();
//   setLoading(true);

//   try {
//     const res = await axios.get(
//       `https://api.weatherapi.com/v1/current.json?key=${key}&q=${inputRef.current.value}&aqi=no`
//     );

//     setData([res.data, ...data]);

//   } catch (err) {
//     alert("city not found");
//   }

//   setLoading(false);
// };

