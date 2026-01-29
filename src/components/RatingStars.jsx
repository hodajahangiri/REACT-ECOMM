import ReactStars from 'react-stars'

function RatingStars({rating}) {
    return (
        <ReactStars
            count={5}
            size={24}
            value={rating}
            half={true}
            edit={false}
            color2={'#ffd700'}/>
    )
}

export default RatingStars