import { memo } from 'react';
import Button from '@shared/ui/Button/Button';
import { ArrowDownWideNarrow, ArrowDownNarrowWide } from 'lucide-react';

interface PostLengthFilterProps {
    sortEnabled: boolean;
    sortDesc: boolean;
    onFilter: React.MouseEventHandler<HTMLButtonElement>;
}

const PostLengthFilter = memo(({ sortDesc, onFilter }: PostLengthFilterProps) => {
    return (
        <Button 
            variant="changingBtn" 
            onClick={onFilter}>
            {sortDesc ? 
                <ArrowDownWideNarrow 
                    size={28} 
                    strokeWidth={2} /> :
                <ArrowDownNarrowWide 
                    size={28} 
                    strokeWidth={2}  /> }
        </Button>
    );
});

export default PostLengthFilter;
