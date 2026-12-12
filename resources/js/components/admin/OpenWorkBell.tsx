import { Link, usePage, usePoll } from '@inertiajs/react';
import { Bell, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useT } from '../../lib/i18n';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

/**
 * The topbar's bell (frontend-behavior §3): the number of open work items and
 * the list "Perlu ditindak". The project decides what is in it through its
 * `open_work` shared prop, refreshed on every visit and every 60s while the
 * tab is visible. A row disappears when its work is done; nothing is marked
 * as read.
 */
export function OpenWorkBell({
    work,
}: {
    work: Yuan.AdminCore.Data.OpenWorkData;
}) {
    const t = useT();
    const { url } = usePage();
    // Keyed to the URL, so following a row closes the list.
    const [openOn, setOpenOn] = useState<string | null>(null);
    usePoll(60_000, { only: ['open_work'] }, { background: 'pause' });
    const count = work.items.reduce((sum, item) => sum + item.count, 0);

    return (
        <Popover
            open={openOn === url}
            onOpenChange={(open) => setOpenOn(open ? url : null)}
        >
            <PopoverTrigger
                aria-label={t('shell.open_work_count', { count })}
                className="relative flex size-control shrink-0 items-center justify-center rounded-full text-foreground transition-colors duration-150 hover:bg-accent"
            >
                <Bell aria-hidden="true" className="size-4.5" />
                {count > 0 && (
                    <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 h-4.5 min-w-4.5 rounded-full bg-primary px-1 text-center text-xs leading-4.5 font-semibold text-primary-foreground tabular-nums"
                    >
                        {count > 99 ? '99+' : count}
                    </span>
                )}
            </PopoverTrigger>
            <PopoverContent
                align="end"
                collisionPadding={8}
                aria-label={t('shell.open_work')}
                className="w-80 sm:w-96"
            >
                <p className="m-0 px-3 py-2 font-semibold">
                    {t('shell.open_work')}
                </p>
                {work.items.length === 0 ? (
                    <p className="m-0 px-3 pb-3 text-table text-muted-foreground">
                        {t('shell.open_work_empty')}
                    </p>
                ) : (
                    <ul className="m-0 flex max-h-96 list-none flex-col overflow-y-auto p-0">
                        {work.items.map((item) => (
                            <li key={`${item.url} ${item.label}`}>
                                <Link
                                    href={item.url}
                                    className="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-table text-foreground no-underline transition-colors duration-150 hover:bg-accent"
                                >
                                    <span className="min-w-0 flex-1">
                                        {item.label}
                                    </span>
                                    {item.detail && (
                                        <span className="shrink-0 text-muted-foreground">
                                            {item.detail}
                                        </span>
                                    )}
                                    <ChevronRight
                                        aria-hidden="true"
                                        className="size-4 shrink-0 text-muted-foreground"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </PopoverContent>
        </Popover>
    );
}
