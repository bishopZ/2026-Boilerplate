import { useState } from 'react';
import { Box, Flex, Heading, IconButton, VStack } from '@chakra-ui/react';
import { useTheme } from 'next-themes';
import { LuMenu, LuX } from 'react-icons/lu';
import { FormattedMessage } from 'react-intl';
import { ROUTES } from '@/client/utilities/constants';
import { AnimatedButton } from '../components/animated-button';
import { Link } from '../components/link';
import { ColorModeToggle } from '../components/color-mode-toggle';
import { LanguageSwitcher } from '../components/language-switcher';

interface NavItem {
  labelId: string;
  to: string;
  isExternal?: boolean;
}

const PUBLIC_NAV: NavItem[] = [
  { labelId: 'nav.home', to: ROUTES.HOME },
  { labelId: 'nav.about', to: ROUTES.ABOUT },
  { labelId: 'nav.login', to: ROUTES.LOGIN },
];

const PRIVATE_NAV: NavItem[] = [
  { labelId: 'nav.product', to: ROUTES.PRODUCT },
  { labelId: 'nav.logout', to: ROUTES.LOGOUT },
];

const NavLinks = ({ items, onClose }: { items: NavItem[]; onClose?: () => void }) => (
  <>
    {items.map(({ labelId, to, isExternal }) => (
      <AnimatedButton
        key={to}
        asChild
        variant="ghost"
        minH="44px"
        onClick={onClose}
      >
        <Link to={to} isExternal={isExternal} reloadDocument={to === ROUTES.LOGOUT}>
          <FormattedMessage id={labelId} />
        </Link>
      </AnimatedButton>
    ))}
  </>
);

const Header = ({ variant }: { variant: 'public' | 'private' }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = variant === 'private' ? PRIVATE_NAV : PUBLIC_NAV;
  const logoTo = variant === 'private' ? ROUTES.PRODUCT : ROUTES.HOME;

  return (
    <>
      <Box
        as="header"
        w="full"
        maxW="100vw"
        boxSizing="border-box"
        overflowX="clip"
        bg={isDark ? 'gray.800' : 'gray.100'}
        color={isDark ? 'gray.100' : 'inherit'}
        py={4}
        px={{ base: 3, sm: 4, md: 8 }}
        boxShadow="sm"
      >
        <Flex w="full" minW={0} justify="space-between" align="center">
          <Heading as="h1" size="lg" minW={0} whiteSpace="nowrap">
            <Link to={logoTo}>
              <FormattedMessage id="app.name" />
            </Link>
          </Heading>

          <Flex gap={4} align="center" display={{ base: 'none', md: 'flex' }}>
            <NavLinks items={navItems} />
            <LanguageSwitcher />
            <ColorModeToggle />
          </Flex>

          <Flex
            align="center"
            gap={{ base: 0, sm: 1 }}
            flexShrink={0}
            whiteSpace="nowrap"
            pr={{ base: '56px', md: 0 }}
            display={{ base: 'flex', md: 'none' }}
          >
            <LanguageSwitcher />
            <ColorModeToggle />
            <IconButton
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              variant="ghost"
              size="lg"
              minH="44px"
              minW="44px"
              maxW="calc(100vw - 2rem)"
              position={{ base: 'fixed', md: 'static' }}
              top={{ base: '1rem', md: 'auto' }}
              right={{ base: '1rem', md: 'auto' }}
              zIndex={{ base: 1100, md: 'auto' }}
              borderRadius="full"
              onClick={() => { setMobileOpen(!mobileOpen); }}
            >
              {mobileOpen ? <LuX /> : <LuMenu />}
            </IconButton>
          </Flex>
        </Flex>

        {mobileOpen && (
          <VStack
            align="stretch"
            pt={4}
            gap={1}
            position={{ base: 'fixed', md: 'static' }}
            top={{ base: '4.5rem', md: 'auto' }}
            right={{ base: '1rem', md: 'auto' }}
            maxW="calc(100vw - 2rem)"
            zIndex={{ base: 1099, md: 'auto' }}
            bg={{ base: isDark ? 'gray.800' : 'white', md: 'transparent' }}
            boxShadow={{ base: 'md', md: 'none' }}
            borderRadius={{ base: 'md', md: 'none' }}
            p={{ base: 4, md: 0 }}
            display={{ base: 'flex', md: 'none' }}
          >
            <NavLinks items={navItems} onClose={() => { setMobileOpen(false); }} />
            <LanguageSwitcher />
          </VStack>
        )}
      </Box>
    </>
  );
};

export const PublicHeader = () => <Header variant="public" />;
export const PrivateHeader = () => <Header variant="private" />;
