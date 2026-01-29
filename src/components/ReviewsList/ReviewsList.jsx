import './ReviewsList.css';
import RatingStars from '../RatingStars';

function ReviewsList({ reviews }) {
    return (
        <div>
            {/* <h2 className='listTitle'>Reviews:</h2> */}
            {
                reviews?.map((review, idx) => (
                    <div key={idx} className='review-box'>
                        <section className='title'>
                            <h4>{review?.reviewerName}</h4>
                            <RatingStars rating={review?.rating} />
                        </section>
                        <hr />
                        <p>{review?.comment}</p>
                        <hr />
                        <section className='footer'>
                            <p>{review?.reviewerEmail}</p>
                            <p>{new Date(review?.date).toLocaleString('en-US')}</p>
                        </section>
                    </div>
                ))
            }
        </div>
    )
}

export default ReviewsList