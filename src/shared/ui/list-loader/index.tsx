import { useDebouncedLoading } from "shared/lib/hooks/use-debounced-loading";
import { LoaderItem } from "../loaders";
import * as S from './styles';

export const ListLoader: React.FC<{ isLoading: boolean }> = ({ isLoading }) => {
  const visible = useDebouncedLoading(isLoading, 250);

  return (
    <S.Wrapper visible={visible}>
      <LoaderItem />
    </S.Wrapper>
  );
};
