import { useState } from "react";

const initialNotes = [
  {
    id: crypto.randomUUID(),
    title: "Coding Challenge",
    content: "The quick brown fox jumps over the lazy dog",
  },

  {
    id: crypto.randomUUID(),
    title: "Coding Challenge",
    content: "The quick brown fox jumps over the lazy dog",
  },

  {
    id: crypto.randomUUID(),
    title: "Coding Challenge",
    content: "The quick brown fox jumps over the lazy dog",
  },

  {
    id: crypto.randomUUID(),
    title: "Coding Challenge",
    content: "The quick brown fox jumps over the lazy dog",
  },
];
export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputsValue, setInputsValue] = useState({
    title: "",
    content: "",
    id: crypto.randomUUID(),
  });
  const [notes, setNote] = useState(initialNotes);
  function handleClick(e) {
    if (!inputsValue.title || !inputsValue.content) return;
    e.preventDefault();
    setNote((curr) => {
      return [...curr, inputsValue];
    });
    setInputsValue({
      title: "",
      content: "",
    });
    setIsOpen(false);
  }

  function handleDelete(id) {
    setNote((note) => note.filter((n) => n.id !== id));
  }
  return (
    <div>
      <Header />
      <Main
        onSetInputsValue={setInputsValue}
        inputsValue={inputsValue}
        onHandleClick={handleClick}
        notes={notes}
        onHandleDelete={handleDelete}
        isOpen={isOpen}
        onSetIsOpen={setIsOpen}
      />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header>
      <h1>📒Note App</h1>
    </header>
  );
}

function Main({
  onSetInputsValue,
  inputsValue,
  onHandleClick,
  notes,
  onHandleDelete,
  isOpen,
  onSetIsOpen,
}) {
  return (
    <main>
      <Input
        onSetInputsValue={onSetInputsValue}
        inputsValue={inputsValue}
        onHandleClick={onHandleClick}
        isOpen={isOpen}
        onSetIsOpen={onSetIsOpen}
      />
      <div className="notes">
        {notes.map((note) => (
          <Note note={note} key={note.id} onHandleDelete={onHandleDelete} />
        ))}
      </div>
    </main>
  );
}

function Input({
  onSetInputsValue,
  inputsValue,
  onHandleClick,
  isOpen,
  onSetIsOpen,
}) {
  function handleChange(e) {
    const { value, name } = e.target;
    onSetInputsValue((curr) => {
      return {
        ...curr,
        [name]: value,
      };
    });
  }
  return (
    <form>
      <input
        type="text"
        placeholder="Enter the title"
        name="title"
        value={inputsValue.title}
        onChange={handleChange}
        onClick={() => onSetIsOpen(true)}
      />
      {isOpen && (
        <>
          {" "}
          <textarea
            rows={2}
            cols={2}
            placeholder="Enter the contetn"
            name="content"
            value={inputsValue.content}
            onChange={handleChange}
          ></textarea>
          <div className="buttons">
            <button className="button" onClick={onHandleClick}>
              +
            </button>
          </div>
        </>
      )}
    </form>
  );
}

function Note({ note, onHandleDelete }) {
  return (
    <div className="note">
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <div className="buttons">
        <button className="btn" onClick={() => onHandleDelete(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

function Footer() {
  let date = new Date();
  return (
    <footer>
      <p>Note App Copyright &copy; {date.getFullYear()}</p>
    </footer>
  );
}
