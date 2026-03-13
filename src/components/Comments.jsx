import './Comments.css'
import { useState } from "react"

const initialComment = {
  name: "",
  comment: "",
  rating: 0,
  movieId: 0
};

const commnetList = [
    {
        id: 1,
        name: "Ahmet Yılmaz",
        comment: "Bu ürün gerçekten harika! Kesinlikle tavsiye ederim.",
        rating: 5,
        movieId: 1
    },
    {
        id: 2,
        name: "Ayşe Demir",
        comment: "Ürün beklentilerimi karşıladı, ancak teslimat biraz gecikti.",
        rating: 4,
        movieId: 2
    },
    {
        id: 3,
        name: "Mehmet Kaya",
        comment: "Ürün kalitesi beklediğim gibi değildi, hayal kırıklığına uğradım.",
        rating: 2,
        movieId: 3
    },
    {
        id: 4,
        name: "Fatma Şahin",
        comment: "Ürün oldukça iyi bir şekilde paketlendi ve hızlı teslimat yapıldı.",
        rating: 5,
        movieId: 1
    }
];

export default function Comments({filmId}) {

    const [comment, setComment] = useState(initialComment);
    const [errors, setErrors] = useState({});

    const [comments, setComments] = useState(commnetList.filter(comment => comment.movieId === filmId));

    const handleChange = (event) => {
      const { name, value } = event.target;
      setComment({...comment, [name]: value });
    };

    const validateForm = () => {
        let isValid = true;
        const newErrors = {};

        if (comment.name.trim() === "") {
            newErrors.name = "Lütfen adınızı girin.";
            isValid = false;
        }
        if (comment.comment.trim() === "") {
            newErrors.comment = "Lütfen yorumunuzu girin.";
            isValid = false;
        }
        else if (comment.comment.trim().length < 10) {
            newErrors.comment = "Yorumunuz en az 10 karakter olmalıdır.";
            isValid = false;
        }
        if (comment.rating === 0) {
            newErrors.rating = "Lütfen bir puan seçin.";
            isValid = false;
        }
        setErrors(newErrors);
        return isValid;
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        
        if (validateForm()){ // true gelirse form geçerli demektir değilse hatalar var demektir
            comment.movieId = filmId;
            comment.id = commnetList.length + 1;
            setComments([...comments, comment]);
            setComment(initialComment);
        }
        else console.log("Form geçersiz");
    };

  return (
    <div className='comments'>
        <h2>Yorumlar</h2>
        <form onSubmit={handleSubmit}>
            <div>
            <label htmlFor="name">Name:</label>
            <input type="text" name="name" onChange={handleChange} value={comment.name} placeholder='Adınızı girin' />
            {errors.name && <p data-cy="error" className="error">{errors.name}</p>}
            </div>
            <div>
            <label htmlFor="comment">Comment:</label>
            <textarea name="comment" rows="4" onChange={handleChange} value={comment.comment} placeholder='Yorumunuzu girin'></textarea>
            {errors.comment && <p data-cy="error" className="error">{errors.comment}</p>}
            </div>
            <div>
            <label htmlFor="rating">Rating</label>
            <select name="rating" onChange={handleChange} value={comment.rating}>
                <option value="0">Puan ver</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>
            {errors.rating && <p data-cy="error" className="error">{errors.rating}</p>}
            </div>
            <button type="submit">Gönder</button>
        </form>
        <div className="comment-list">
            <h3>Yorum Listesi</h3>
            {comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                    <h4>{comment.name}</h4>
                    <p>{comment.comment}</p>
                    <p>Puan: {comment.rating}</p>
                </div>
            ))}
        </div>
    </div>
  )
}
