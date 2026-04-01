import React from "react";

const Card = ({weather})=>{

    return(
        <div className="card">
            
            <h2>{weather.location.name}</h2>

            <p className="date">
                {weather.location.localtime},{weather.location.country}
            </p>

            <div className="row">
                <h1>{weather.current.temp_c}°C</h1>

                <img src={weather.current.condition.icon} alt="weater icon"
                style={{ width: "80px", height: "80px" }}
                />
            </div>

            <p className="condition">
                {weather.current.condition.text}
            </p>

        </div>
    );

};
export default Card;