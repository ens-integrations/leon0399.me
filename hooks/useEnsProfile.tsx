import { useQuery } from '@tanstack/react-query'
import { type Address, createPublicClient, http } from 'viem'
import { mainnet } from 'viem/chains'
import { normalize } from 'viem/ens'

const ONE_DAY = 24 * 60 * 60 * 1000

// wagmi 0.x resolves ENS through ethers v5, which does not support ENSv2
const client = createPublicClient({
  chain: mainnet,
  // Same endpoint as the wagmi `publicProvider()`
  transport: http('https://cloudflare-eth.com'),
})

export const useEnsProfile = (address?: Address) => {
  const { data: ensName } = useQuery({
    queryKey: ['ens', 'name', address],
    queryFn: () => client.getEnsName({ address: address! }),
    enabled: !!address,
    staleTime: ONE_DAY,
  })

  const { data: ensAvatar } = useQuery({
    queryKey: ['ens', 'avatar', ensName],
    queryFn: () => client.getEnsAvatar({ name: normalize(ensName!) }),
    enabled: !!ensName,
    staleTime: ONE_DAY,
  })

  return { ensName, ensAvatar }
}
