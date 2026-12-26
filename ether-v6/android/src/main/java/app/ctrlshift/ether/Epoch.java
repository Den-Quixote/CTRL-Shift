package app.ctrlshift.ether;

/** Main-thread state. All asynchronous results carry the epoch of their request. */
final class Epoch {
    private long current;
    private boolean foreground, pending, open;

    void resume() { foreground = true; }
    void pause() { foreground = false; lock(); }
    void lock() { current++; pending = false; open = false; }

    long begin() {
        if (!foreground || open || pending) return 0;
        pending = true;
        return ++current;
    }
    boolean pending(long id) {
        return foreground && pending && id == current;
    }
    boolean complete(long id) {
        if (!pending(id)) return false;
        pending = false;
        open = true;
        return true;
    }
    boolean permits(long id) {
        return foreground && open && id == current;
    }
    boolean foreground() { return foreground; }
    boolean idle() { return foreground && !open && !pending; }
}
