interface Props {
    onDelete: () => void;
}

const DeleteBtn = ({ onDelete }: Props) => {
    return (
        <button
            type="button"
            className="btn btn-danger"
            onClick={onDelete}
        >
            Delete
        </button>
    );
};

export default DeleteBtn;