import { Spinner } from "@/components/ui/spinner";

interface ILoadingSwapProps extends React.ComponentProps<typeof Button> {
  isLoading: boolean;
  text: string;
}

export function LoadingSwap({ isLoading, text }: ILoadingSwapProps) {
  return isLoading ? <Spinner /> : text;
}
